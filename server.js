const express = require("express");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, "db.json");
const SESSION_SECRET = process.env.SESSION_SECRET || "retrosneaks-dev-secret-change-in-prod";

app.use(express.json());
app.use(express.static(__dirname));

// --- Password & Session Helpers ---
function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString("hex");
    const derived = crypto.scryptSync(password, salt, 64).toString("hex");
    return `${salt}:${derived}`;
}

function verifyPassword(password, stored) {
    const [salt, hash] = String(stored).split(":");
    if (!salt || !hash) return false;
    const derived = crypto.scryptSync(password, salt, 64);
    const hashBuf = Buffer.from(hash, "hex");
    if (derived.length !== hashBuf.length) return false;
    return crypto.timingSafeEqual(derived, hashBuf);
}

function signToken(payload) {
    const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
    const sig = crypto.createHmac("sha256", SESSION_SECRET).update(data).digest("base64url");
    return `${data}.${sig}`;
}

function verifyToken(token) {
    if (!token || typeof token !== "string") return null;
    const parts = token.split(".");
    if (parts.length !== 2) return null;
    const [data, sig] = parts;
    const expected = crypto.createHmac("sha256", SESSION_SECRET).update(data).digest("base64url");
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expected);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
    try {
        return JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    } catch (e) {
        return null;
    }
}

function parseCookies(req) {
    const header = req.headers.cookie || "";
    const cookies = {};
    header.split(";").forEach((pair) => {
        const idx = pair.indexOf("=");
        if (idx > -1) {
            const k = pair.slice(0, idx).trim();
            const v = decodeURIComponent(pair.slice(idx + 1).trim());
            cookies[k] = v;
        }
    });
    return cookies;
}

// --- Seed & Persistence ---
const INITIAL_PRODUCTS = [
    // Travis Scott
    { id: "travis-0", category: "travis", index: 0, name: "Air Jordan 1 Retro Low OG SP 'Canary' x Travis Scott", img: "Travis Scott/Air Jordan 1 Retro Low OG SP 'Canary' x Travis Scott.webp", price: 3899, mrp: 5599 },
    { id: "travis-1", category: "travis", index: 1, name: "Nike Air Jordan 1 Low OG SP 'Black Phantom' x Travis Scott", img: "Travis Scott/Nike Air Jordan 1 Low OG SP 'Black Phantom' x Travis Scott.webp", price: 4499, mrp: 5999 },
    { id: "travis-2", category: "travis", index: 2, name: "Travis Scott x Air Force 1 'Utopia'", img: "Travis Scott/Travis Scott x Air Force 1 'Utopia'.webp", price: 2999, mrp: 4599 },
    { id: "travis-3", category: "travis", index: 3, name: "Travis Scott x Air Jordan 1 Low OG SP 'Medium Olive'", img: "Travis Scott/Travis Scott x Air Jordan 1 Low OG SP 'Medium Olive'.webp", price: 3299, mrp: 4999 },
    { id: "travis-4", category: "travis", index: 4, name: "Travis Scott x Air Jordan 1 Retro Low OG SP 'Velvet Brown'", img: "Travis Scott/Travis Scott x Air Jordan 1 Retro Low OG SP 'Velvet Brown'.webp", price: 3599, mrp: 5499 },
    { id: "travis-5", category: "travis", index: 5, name: "Travis Scott x Jordan Jumpman Jack TR 'Bright Cactus'", img: "Travis Scott/Travis Scott x Jordan Jumpman Jack TR 'Bright Cactus'.webp", price: 2799, mrp: 4299 },
    // Dunks
    { id: "dunks-0", category: "dunks", index: 0, name: "Nike DUNK LOW PARTICULAR ROSE", img: "Dunks/Nike DUNK LOW PARTICULAR ROSE.webp", price: 1299, mrp: 1899 },
    { id: "dunks-1", category: "dunks", index: 1, name: "Nike DUNK LOW RETRO CREAM", img: "Dunks/Nike DUNK LOW RETRO CREAM.webp", price: 1199, mrp: 1799 },
    { id: "dunks-2", category: "dunks", index: 2, name: "Nike DUNK LOW RETRO PREMIUM BLACK", img: "Dunks/Nike DUNK LOW RETRO PREMIUM BLACK.webp", price: 1499, mrp: 1999 },
    { id: "dunks-3", category: "dunks", index: 3, name: "Nike DUNK LOW RETRO PREMIUM", img: "Dunks/Nike DUNK LOW RETRO PREMIUM.webp", price: 1399, mrp: 1899 },
    { id: "dunks-4", category: "dunks", index: 4, name: "Nike DUNK LOW RETRO SE", img: "Dunks/Nike DUNK LOW RETRO SE.webp", price: 1099, mrp: 1699 },
    { id: "dunks-5", category: "dunks", index: 5, name: "Nike DUNK LOW", img: "Dunks/Nike DUNK LOW.webp", price: 999, mrp: 1599 },
    // Jordan
    { id: "jordan-0", category: "jordan", index: 0, name: "AIR JORDAN 1 LOW SE OIL GREY", img: "Jordans/AIR JORDAN 1 LOW SE OIL GREY.webp", price: 1599, mrp: 2499 },
    { id: "jordan-1", category: "jordan", index: 1, name: "AIR JORDAN 1 LOW SE", img: "Jordans/AIR JORDAN 1 LOW SE.webp", price: 1499, mrp: 2399 },
    { id: "jordan-2", category: "jordan", index: 2, name: "AIR JORDAN 1 MID", img: "Jordans/AIR JORDAN 1 MID.webp", price: 1799, mrp: 2699 },
    { id: "jordan-3", category: "jordan", index: 3, name: "FLIGHT COURT", img: "Jordans/FLIGHT COURT.webp", price: 1299, mrp: 1999 },
    // Force
    { id: "force-0", category: "force", index: 0, name: "Air Force 1 '07 COCONUT MILK BLACK", img: "Air Force/Air Force 1 '07 COCONUT MILK BLACK.webp", price: 1099, mrp: 1599 },
    { id: "force-1", category: "force", index: 1, name: "Air Force 1 '07 Triple Black", img: "Air Force/Air Force 1 '07 'Triple Black'.webp", price: 1199, mrp: 1699 },
    { id: "force-2", category: "force", index: 2, name: "Air Force 1 '07 White", img: "Air Force/Air Force 1 '07 'White'.webp", price: 999, mrp: 1499 },
    { id: "force-3", category: "force", index: 3, name: "AIR FORCE 1 MID OFF WHITE", img: "Air Force/AIR FORCE 1 MID OFF WHITE.webp", price: 1299, mrp: 1899 },
    { id: "force-4", category: "force", index: 4, name: "Air Force 1 '07 BURGUNDY", img: "Air Force/Air Force 1'07 BURGUNDY.webp", price: 1099, mrp: 1599 },
    { id: "force-5", category: "force", index: 5, name: "Air Force 1 '07 UNIVERSITY GOLD", img: "Air Force/Air Force 1'07 UNIVERSITY GOLD.webp", price: 1199, mrp: 1699 },
    // Adidas
    { id: "addidas-0", category: "addidas", index: 0, name: "HANDBALL SPEZIAL", img: "Adidas/HANDBALL SPEZIAL.webp", price: 1099, mrp: 1799 },
    { id: "addidas-1", category: "addidas", index: 1, name: "SAMBA OG CLOUD WHITE", img: "Adidas/SAMBA OG CLOUD WHITE.webp", price: 1299, mrp: 1999 },
    { id: "addidas-2", category: "addidas", index: 2, name: "SAMBA OG", img: "Adidas/SAMBA OG.webp", price: 1199, mrp: 1899 },
    { id: "addidas-3", category: "addidas", index: 3, name: "X CHAVARRIA FORUM 84", img: "Adidas/X CHAVARRIA FORUM 84.webp", price: 1399, mrp: 2199 },
    { id: "addidas-4", category: "addidas", index: 4, name: "X CHAVARRIA JABBAR LOW BLACK", img: "Adidas/X CHAVARRIA JABBAR LOW BLACK.webp", price: 1499, mrp: 2299 },
    { id: "addidas-5", category: "addidas", index: 5, name: "X CHAVARRIA JABBAR LOW", img: "Adidas/X CHAVARRIA JABBAR LOW.webp", price: 1399, mrp: 2199 }
].map((p) => ({
    ...p,
    stock: { "UK 6": 6, "UK 7": 8, "UK 8": 8, "UK 9": 5 }
}));

const INITIAL_COUPONS = [
    { code: "RETRO10", type: "percent", value: 10, minOrder: 1000, description: "10% off on orders above ₹1000" },
    { code: "SNEAK200", type: "flat", value: 200, minOrder: 1500, description: "Flat ₹200 off on orders above ₹1500" }
];

function loadDB() {
    if (!fs.existsSync(DB_PATH)) {
        const seed = {
            users: [
                {
                    id: "usr-admin",
                    name: "RetroSneaks Admin",
                    email: "admin@retrosneaks.in",
                    address: "RetroSneaks HQ, Bengaluru",
                    passwordHash: hashPassword("admin123"),
                    role: "admin",
                    wishlist: [],
                    createdAt: new Date().toISOString()
                }
            ],
            products: INITIAL_PRODUCTS,
            coupons: INITIAL_COUPONS,
            orders: [],
            nextOrderNumber: 1001
        };
        fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2));
        return seed;
    }
    return JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
}

function saveDB(db) {
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

function sanitizeUser(user) {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role || "customer",
        wishlist: user.wishlist || []
    };
}

// --- Auth Middleware ---
function attachUser(req, res, next) {
    const cookies = parseCookies(req);
    const tokenData = verifyToken(cookies.rs_session);
    if (tokenData && tokenData.userId) {
        const db = loadDB();
        const user = db.users.find((u) => u.id === tokenData.userId);
        if (user) {
            req.user = user;
        }
    }
    next();
}

function requireAuth(req, res, next) {
    if (!req.user) {
        return res.status(401).json({ error: "Authentication required" });
    }
    next();
}

function requireAdmin(req, res, next) {
    if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({ error: "Admin access required" });
    }
    next();
}

app.use(attachUser);

// --- Auth Routes ---
app.post("/api/auth/register", (req, res) => {
    const { name, email, address, password } = req.body || {};
    if (!name || !email || !address || !password) {
        return res.status(400).json({ error: "Please fill all fields" });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: "Please enter a valid email address" });
    }
    if (String(password).length < 4) {
        return res.status(400).json({ error: "Password must be at least 4 characters" });
    }

    const db = loadDB();
    if (db.users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
        return res.status(409).json({ error: "Account already exists" });
    }

    const newUser = {
        id: "usr-" + crypto.randomBytes(6).toString("hex"),
        name: name.trim(),
        email: email.trim(),
        address: address.trim(),
        passwordHash: hashPassword(password),
        role: "customer",
        wishlist: [],
        createdAt: new Date().toISOString()
    };
    db.users.push(newUser);
    saveDB(db);

    res.status(201).json({ user: sanitizeUser(newUser), message: "Account created! Please login." });
});

app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body || {};
    if (!email || !password) {
        return res.status(400).json({ error: "Please enter email and password" });
    }

    const db = loadDB();
    const user = db.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!user || !verifyPassword(password, user.passwordHash)) {
        return res.status(401).json({ error: "Invalid email or password" });
    }

    const token = signToken({ userId: user.id, role: user.role });
    res.setHeader(
        "Set-Cookie",
        `rs_session=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=604800`
    );
    res.json({ user: sanitizeUser(user) });
});

app.post("/api/auth/logout", (req, res) => {
    res.setHeader("Set-Cookie", "rs_session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0");
    res.json({ ok: true });
});

app.get("/api/auth/me", (req, res) => {
    if (!req.user) return res.json({ user: null });
    res.json({ user: sanitizeUser(req.user) });
});

// --- Product Routes ---
app.get("/api/products", (req, res) => {
    const db = loadDB();
    let list = [...db.products];
    const { category, q, minPrice, maxPrice, sort } = req.query;

    if (category && category !== "all") {
        list = list.filter((p) => p.category === category);
    }
    if (q) {
        const query = String(q).toLowerCase();
        list = list.filter((p) => p.name.toLowerCase().includes(query));
    }
    if (minPrice) {
        list = list.filter((p) => p.price >= Number(minPrice));
    }
    if (maxPrice) {
        list = list.filter((p) => p.price <= Number(maxPrice));
    }
    if (sort === "price-asc") {
        list.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
        list.sort((a, b) => b.price - a.price);
    }
    res.json({ products: list });
});

app.get("/api/products/:id", (req, res) => {
    const db = loadDB();
    const product = db.products.find((p) => p.id === req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json({ product });
});

// --- Wishlist Routes ---
app.get("/api/wishlist", requireAuth, (req, res) => {
    res.json({ wishlist: req.user.wishlist || [] });
});

app.post("/api/wishlist/toggle", requireAuth, (req, res) => {
    const { productId } = req.body || {};
    if (!productId) return res.status(400).json({ error: "productId is required" });

    const db = loadDB();
    const user = db.users.find((u) => u.id === req.user.id);
    if (!user.wishlist) user.wishlist = [];

    const idx = user.wishlist.indexOf(productId);
    if (idx > -1) {
        user.wishlist.splice(idx, 1);
    } else {
        user.wishlist.push(productId);
    }
    saveDB(db);
    res.json({ wishlist: user.wishlist });
});

// --- Coupon Validation ---
app.post("/api/coupons/validate", (req, res) => {
    const { code, subtotal } = req.body || {};
    if (!code) return res.status(400).json({ error: "Enter a coupon code" });

    const db = loadDB();
    const coupon = db.coupons.find((c) => c.code.toUpperCase() === String(code).trim().toUpperCase());
    if (!coupon) return res.status(404).json({ error: "Invalid coupon code" });

    const amount = Number(subtotal) || 0;
    if (amount < coupon.minOrder) {
        return res.status(400).json({ error: `Minimum order ₹${coupon.minOrder} required for ${coupon.code}` });
    }

    const discount = coupon.type === "percent" ? Math.round((amount * coupon.value) / 100) : coupon.value;
    res.json({ coupon, discount: Math.min(discount, amount) });
});

// Each request works on a fresh DB snapshot. Only save after every line succeeds.
function adjustStock(products, items, direction) {
    for (const { id, size, qty } of items) {
        const product = products.find(p => p.id === id);
        if (!product && direction === 1) continue; // Product removed since purchase.
        const available = product?.stock?.[size];
        if (!Number.isSafeInteger(available) || !Number.isSafeInteger(qty) || qty < 1 ||
            available + direction * qty < 0) {
            return `Insufficient stock for ${product?.name || id} (${size})`;
        }
        product.stock[size] += direction * qty;
    }
}

// --- Orders Routes ---
app.post("/api/orders", requireAuth, (req, res) => {
    const { items, address, couponCode, paymentMethod } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: "Cart is empty" });
    }
    const deliveryAddress = String(address || req.user.address || "").trim();
    if (!deliveryAddress) {
        return res.status(400).json({ error: "Delivery address is required" });
    }

    const db = loadDB();
    let subtotal = 0;
    const verifiedItems = [];

    for (const item of items) {
        if (!item) return res.status(400).json({ error: "Invalid cart item" });
        const product = db.products.find(
            (p) => item.id ? p.id === item.id : p.name === item.name
        );
        if (!product) {
            return res.status(400).json({ error: `Product not found: ${item.name}` });
        }
        const { qty, size } = item;
        if (!Number.isSafeInteger(qty) || qty < 1 || typeof size !== "string") {
            return res.status(400).json({ error: "Invalid quantity or size" });
        }
        subtotal += product.price * qty;
        verifiedItems.push({
            id: product.id,
            name: product.name,
            img: product.img,
            price: product.price,
            size,
            qty
        });
    }

    const stockError = adjustStock(db.products, verifiedItems, -1);
    if (stockError) return res.status(400).json({ error: stockError });

    let discount = 0;
    let appliedCoupon = null;
    if (couponCode) {
        const coupon = db.coupons.find((c) => c.code.toUpperCase() === String(couponCode).trim().toUpperCase());
        if (coupon && subtotal >= coupon.minOrder) {
            discount = coupon.type === "percent" ? Math.round((subtotal * coupon.value) / 100) : coupon.value;
            discount = Math.min(discount, subtotal);
            appliedCoupon = coupon.code;
        }
    }

    const orderId = `RS-${db.nextOrderNumber++}`;
    const order = {
        orderId,
        userId: req.user.id,
        customer: {
            name: req.user.name,
            email: req.user.email,
            address: deliveryAddress
        },
        items: verifiedItems,
        subtotal,
        discount,
        couponCode: appliedCoupon,
        total: subtotal - discount,
        paymentMethod: paymentMethod || "UPI",
        status: paymentMethod === "COD" ? "Confirmed (COD)" : "Confirmed",
        date: new Date().toLocaleString("en-IN"),
        createdAt: new Date().toISOString()
    };

    db.orders.unshift(order);
    saveDB(db);
    res.status(201).json({ order });
});

app.get("/api/orders", requireAuth, (req, res) => {
    const db = loadDB();
    const orders = db.orders.filter((o) => o.userId === req.user.id);
    res.json({ orders });
});

// --- Admin Routes ---
app.get("/api/admin/orders", requireAdmin, (req, res) => {
    const db = loadDB();
    res.json({ orders: db.orders });
});

app.patch("/api/admin/orders/:orderId/status", requireAdmin, (req, res) => {
    const { status } = req.body || {};
    const allowed = ["Confirmed", "Confirmed (COD)", "Processing", "Shipped", "Delivered", "Cancelled"];
    if (!allowed.includes(status)) {
        return res.status(400).json({ error: "Invalid status" });
    }
    const db = loadDB();
    const order = db.orders.find((o) => o.orderId === req.params.orderId);
    if (!order) return res.status(404).json({ error: "Order not found" });
    const wasCancelled = order.status === "Cancelled";
    const cancelled = status === "Cancelled";
    if (wasCancelled !== cancelled) {
        const error = adjustStock(db.products, order.items, cancelled ? 1 : -1);
        if (error) return res.status(409).json({ error });
    }
    order.status = status;
    saveDB(db);
    res.json({ order });
});

app.post("/api/admin/products", requireAdmin, (req, res) => {
    const { name, category, img, price, mrp, stock } = req.body || {};
    if (!name || !category || !price || !mrp) {
        return res.status(400).json({ error: "Name, category, price, and MRP are required" });
    }
    const db = loadDB();
    const catItems = db.products.filter((p) => p.category === category);
    const newProduct = {
        id: `${category}-${Date.now()}`,
        category,
        index: catItems.length,
        name: String(name).trim(),
        img: img ? String(img).trim() : "RetroSneaks.png",
        price: Number(price),
        mrp: Number(mrp),
        stock: stock || { "UK 6": 5, "UK 7": 5, "UK 8": 5, "UK 9": 5 }
    };
    db.products.push(newProduct);
    saveDB(db);
    res.status(201).json({ product: newProduct });
});

app.put("/api/admin/products/:id", requireAdmin, (req, res) => {
    const db = loadDB();
    const product = db.products.find((p) => p.id === req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });

    const { name, price, mrp, stock } = req.body || {};
    if (name !== undefined) product.name = String(name).trim();
    if (price !== undefined) product.price = Number(price);
    if (mrp !== undefined) product.mrp = Number(mrp);
    if (stock !== undefined) product.stock = stock;
    saveDB(db);
    res.json({ product });
});

app.delete("/api/admin/products/:id", requireAdmin, (req, res) => {
    const db = loadDB();
    const idx = db.products.findIndex((p) => p.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: "Product not found" });
    db.products.splice(idx, 1);
    saveDB(db);
    res.json({ ok: true });
});

app.listen(PORT, () => {
    loadDB();
    console.log(`RetroSneaks server running at http://localhost:${PORT}`);
});
