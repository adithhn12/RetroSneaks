const PRODUCTS = {
    travis: [
        { name: "Air Jordan 1 Retro Low OG SP 'Canary' x Travis Scott", img: "Travis Scott/Air Jordan 1 Retro Low OG SP 'Canary' x Travis Scott.webp", price: 3899, mrp: 5599 },
        { name: "Nike Air Jordan 1 Low OG SP 'Black Phantom' x Travis Scott", img: "Travis Scott/Nike Air Jordan 1 Low OG SP 'Black Phantom' x Travis Scott.webp", price: 4499, mrp: 5999 },
        { name: "Travis Scott x Air Force 1 'Utopia'", img: "Travis Scott/Travis Scott x Air Force 1 'Utopia'.webp", price: 2999, mrp: 4599 },
        { name: "Travis Scott x Air Jordan 1 Low OG SP 'Medium Olive'", img: "Travis Scott/Travis Scott x Air Jordan 1 Low OG SP 'Medium Olive'.webp", price: 3299, mrp: 4999 },
        { name: "Travis Scott x Air Jordan 1 Retro Low OG SP 'Velvet Brown'", img: "Travis Scott/Travis Scott x Air Jordan 1 Retro Low OG SP 'Velvet Brown'.webp", price: 3599, mrp: 5499 },
        { name: "Travis Scott x Jordan Jumpman Jack TR 'Bright Cactus'", img: "Travis Scott/Travis Scott x Jordan Jumpman Jack TR 'Bright Cactus'.webp", price: 2799, mrp: 4299 }
    ],
    dunks: [
        { name: "Nike DUNK LOW PARTICULAR ROSE", img: "Dunks/Nike DUNK LOW PARTICULAR ROSE.webp", price: 1299, mrp: 1899 },
        { name: "Nike DUNK LOW RETRO CREAM", img: "Dunks/Nike DUNK LOW RETRO CREAM.webp", price: 1199, mrp: 1799 },
        { name: "Nike DUNK LOW RETRO PREMIUM BLACK", img: "Dunks/Nike DUNK LOW RETRO PREMIUM BLACK.webp", price: 1499, mrp: 1999 },
        { name: "Nike DUNK LOW RETRO PREMIUM", img: "Dunks/Nike DUNK LOW RETRO PREMIUM.webp", price: 1399, mrp: 1899 },
        { name: "Nike DUNK LOW RETRO SE", img: "Dunks/Nike DUNK LOW RETRO SE.webp", price: 1099, mrp: 1699 },
        { name: "Nike DUNK LOW", img: "Dunks/Nike DUNK LOW.webp", price: 999, mrp: 1599 }
    ],
    jordan: [
        { name: "AIR JORDAN 1 LOW SE OIL GREY", img: "Jordans/AIR JORDAN 1 LOW SE OIL GREY.webp", price: 1599, mrp: 2499 },
        { name: "AIR JORDAN 1 LOW SE", img: "Jordans/AIR JORDAN 1 LOW SE.webp", price: 1499, mrp: 2399 },
        { name: "AIR JORDAN 1 MID", img: "Jordans/AIR JORDAN 1 MID.webp", price: 1799, mrp: 2699 },
        { name: "FLIGHT COURT", img: "Jordans/FLIGHT COURT.webp", price: 1299, mrp: 1999 }
    ],
    force: [
        { name: "Air Force 1 '07 COCONUT MILK BLACK", img: "Air Force/Air Force 1 '07 COCONUT MILK BLACK.webp", price: 1099, mrp: 1599 },
        { name: "Air Force 1 '07 Triple Black", img: "Air Force/Air Force 1 '07 'Triple Black'.webp", price: 1199, mrp: 1699 },
        { name: "Air Force 1 '07 White", img: "Air Force/Air Force 1 '07 'White'.webp", price: 999, mrp: 1499 },
        { name: "AIR FORCE 1 MID OFF WHITE", img: "Air Force/AIR FORCE 1 MID OFF WHITE.webp", price: 1299, mrp: 1899 },
        { name: "Air Force 1 '07 BURGUNDY", img: "Air Force/Air Force 1'07 BURGUNDY.webp", price: 1099, mrp: 1599 },
        { name: "Air Force 1 '07 UNIVERSITY GOLD", img: "Air Force/Air Force 1'07 UNIVERSITY GOLD.webp", price: 1199, mrp: 1699 }
    ],
    addidas: [
        { name: "HANDBALL SPEZIAL", img: "Adidas/HANDBALL SPEZIAL.webp", price: 1099, mrp: 1799 },
        { name: "SAMBA OG CLOUD WHITE", img: "Adidas/SAMBA OG CLOUD WHITE.webp", price: 1299, mrp: 1999 },
        { name: "SAMBA OG", img: "Adidas/SAMBA OG.webp", price: 1199, mrp: 1899 },
        { name: "X CHAVARRIA FORUM 84", img: "Adidas/X CHAVARRIA FORUM 84.webp", price: 1399, mrp: 2199 },
        { name: "X CHAVARRIA JABBAR LOW BLACK", img: "Adidas/X CHAVARRIA JABBAR LOW BLACK.webp", price: 1499, mrp: 2299 },
        { name: "X CHAVARRIA JABBAR LOW", img: "Adidas/X CHAVARRIA JABBAR LOW.webp", price: 1399, mrp: 2199 }
    ]
};

const PRODUCT_DESCRIPTIONS = {
    travis: "Premium first-copy sneaker inspired by Travis Scott collaborations. Built for hype and street style.",
    dunks: "Everyday low-top sneaker with clean design and comfortable fit.",
    jordan: "Iconic Jordan-inspired style with a modern streetwear touch.",
    force: "Timeless Air Force design built for durability and comfort.",
    addidas: "Minimal retro-inspired sneaker for casual everyday wear."
};

const PRODUCT_DETAILS = {
    travis: [
        "Premium first-copy quality",
        "Hype streetwear design",
        "True-to-size fit",
        "Comfortable daily wear"
    ],
    dunks: [
        "Lightweight everyday sneaker",
        "Clean low-top silhouette",
        "Easy outfit pairing",
        "Long-wear comfort"
    ],
    jordan: [
        "Classic Jordan styling",
        "Padded ankle support",
        "Durable sole",
        "Street-ready look"
    ],
    force: [
        "Timeless Air Force shape",
        "Strong outsole grip",
        "Daily wear comfort",
        "Lifestyle-friendly"
    ],
    addidas: [
        "Retro casual design",
        "Lightweight build",
        "Soft inner cushioning",
        "Breathable comfort"
    ]
};

const shoeSizes = ["UK 6", "UK 7", "UK 8", "UK 9"];
let inventory = [];
let inventoryReady = false;
let localInventory = location.protocol === "file:";

function readStoredJson(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
}

async function loadInventory() {
    if (!localInventory) {
        const response = await fetch("/api/products", { cache: "no-store" });
        // A static development server has no store API.
        if (response.status === 404) localInventory = true;
        else {
            if (!response.ok) throw new Error("Inventory unavailable");
            const data = await response.json();
            if (!Array.isArray(data.products)) throw new Error("Inventory unavailable");
            inventory = data.products;
        }
    }
    if (localInventory) {
        const saved = readStoredJson("localStock", {});
        inventory = Object.entries(PRODUCTS).flatMap(([category, list]) =>
            list.map((p, index) => {
                const id = `${category}-${index}`;
                const stock = Object.fromEntries(shoeSizes.map(size => [size, saved[id]?.[size] ?? 5]));
                return { ...p, category, index, id, stock };
            })
        );
    }
    inventoryReady = true;
    const raw = getCart();
    const adjusted = normalizeCart(raw);
    if (JSON.stringify(raw) !== JSON.stringify(adjusted)) saveCart(adjusted);
    return inventory;
}

function getCart() {
    const cart = readStoredJson("cart", []);
    return Array.isArray(cart) ? cart : [];
}

function stockLimit(id, size) {
    const count = inventory.find(p => p.id === id)?.stock?.[size];
    return Number.isSafeInteger(count) && count > 0 ? count : 0;
}

function remainingStock(id, size, cart = getCart()) {
    const used = cart.reduce((n, row) => row.id === id && row.size === size ? n + Number(row.qty) : n, 0);
    return Math.max(0, stockLimit(id, size) - used);
}

function normalizeCart(rows) {
    const cart = [];
    for (const row of rows) {
        const product = inventory.find(p => row.id ? p.id === row.id : p.name === row.name);
        if (!product) continue;
        const { id, name, img, price } = product;
        const size = row.size;
        const qty = Math.min(Math.floor(Number(row.qty) || 1), remainingStock(id, size, cart));
        if (qty <= 0) continue;
        const existing = cart.find(c => c.id === id && c.size === size);
        if (existing) existing.qty += qty;
        else cart.push({ id, name, img, price, size, qty });
    }
    return cart;
}

function saveCart(cart) {
    if (!inventoryReady) return;
    localStorage.setItem("cart", JSON.stringify(normalizeCart(cart)));
    window.dispatchEvent(new Event("cartchange"));
}

function getCartTotalItems() {
    return getCart().reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
}

function addCartItem(item) {
    const cart = getCart();
    if (!inventoryReady || remainingStock(item.id, item.size, cart) < item.qty) return false;
    saveCart([...cart, item]);
    return true;
}

function commitLocalStock(cart) {
    const saved = readStoredJson("localStock", {});
    for (const { id, size, qty } of cart) {
        saved[id] ??= {};
        saved[id][size] = stockLimit(id, size) - qty;
    }
    localStorage.setItem("localStock", JSON.stringify(saved));
}

// Keep the chosen size visible when the last available pair is in the cart.
function refreshSizePicker(select, id, cart) {
    const selected = select.value;
    const options = shoeSizes.map(size => {
        const left = remainingStock(id, size, cart);
        const label = left ? size + " (" + left + " left)" :
            size + (stockLimit(id, size) ? " (Max in cart)" : " (Sold out)");
        const option = new Option(label, size);
        option.disabled = !left;
        return option;
    });
    select.replaceChildren(...options);
    select.value = selected || options.find(o => !o.disabled)?.value || shoeSizes[0];
    const left = remainingStock(id, select.value, cart);
    const button = select.nextElementSibling;
    button.disabled = !left;
    button.textContent = left ? "Add to cart" : stockLimit(id, select.value) ? "Max in cart" : "Sold out";
    return left;
}

// Recheck stock when returning from checkout or another tab changes the cart.
window.addEventListener("pageshow", event => {
    if (event.persisted) location.reload();
});
window.addEventListener("storage", event => {
    if (event.key === "localStock") {
        location.reload();
    } else if (event.key === "cart" && inventoryReady) {
        window.dispatchEvent(new Event("cartchange"));
    }
});
