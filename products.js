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

// Stable catalog IDs are shared by the local catalog and the products API.
const SHOE_INFO = {
    "travis-0": {
        about: "A royal blue reverse Swoosh stretches across the pale side panel of the Canary. Yellow overlays frame the toe and heel, with a thin gum edge beneath the white midsole.",
        features: ["Reverse Swoosh", "Canary yellow", "Gum outsole"]
    },
    "travis-1": {
        about: "Light stitching traces the black panels of the Black Phantom, outlining the oversized reverse Swoosh. The dark laces, midsole and tread keep the rest of the shoe monochrome.",
        features: ["Contrast stitching", "Black sole", "Low collar"]
    },
    "travis-2": {
        about: "The Utopia edition keeps the white Air Force 1 shape and adds a small handwritten graphic near the heel. The white Swoosh blends into the side panel, leaving the artwork as the main accent.",
        features: ["Utopia artwork", "Tonal Swoosh", "White low-top"]
    },
    "travis-3": {
        about: "On the Medium Olive, a black reverse Swoosh crosses from the white heel panel onto an olive side panel. A small red mark at the heel stands out above the cream midsole.",
        features: ["Olive toe box", "Reverse Swoosh", "Red heel accent"]
    },
    "travis-4": {
        about: "Velvet Brown pairs a deep brown upper with a nearly black reverse Swoosh. Lighter brown seams outline the toe and heel, and the brown midsole continues the colour down to the tread.",
        features: ["Tonal brown", "Reverse Swoosh", "Low collar"]
    },
    "travis-5": {
        about: "A strap crosses the lower laces of the Jumpman Jack. Bright yellow-green panels peek through the cream overlays, and black sections of the outsole wrap up the sides.",
        features: ["Forefoot strap", "Bright Cactus accents", "Wraparound sole"]
    },
    "dunks-0": {
        about: "Soft rose panels wrap around a white toe box and continue up the lace row. The matching pink Swoosh and outsole repeat the same colour on either side of a white midsole.",
        features: ["Rose overlays", "White toe box", "Pink tread"]
    },
    "dunks-1": {
        about: "The Cream Dunk uses a slightly darker beige Swoosh to break up the pale upper. Cream laces and a matching sole give the layered panels a subtle tone-on-tone finish.",
        features: ["Cream upper", "Beige Swoosh", "Tonal laces"]
    },
    "dunks-2": {
        about: "The black Retro Premium uses texture to separate its panels. A fine grid covers the side panel behind the smoother black Swoosh, and the dark sole runs uninterrupted from heel to toe.",
        features: ["Textured panels", "Tonal branding", "Black outsole"]
    },
    "dunks-3": {
        about: "Warm brown shades run across the toe, laces and side panels of this Retro Premium. A darker heel tab and a lighter caramel sole frame the upper.",
        features: ["Brown overlays", "Dark heel tab", "Caramel sole"]
    },
    "dunks-4": {
        about: "Chocolate brown overlays frame the cream toe and side panels of this Dunk Low SE. The curved Swoosh meets the rear overlay just below the low collar.",
        features: ["Cream base", "Brown Swoosh", "Two-tone sole"]
    },
    "dunks-5": {
        about: "This Dunk Low pairs reddish-brown panels with a white base. The dark lace row follows the curve of the toe overlay, while the white midsole separates the upper from the matching dark tread.",
        features: ["Reddish-brown trim", "White side panels", "Low collar"]
    },
    "jordan-0": {
        about: "The Oil Grey edition combines a grey lace panel, pink toe box and purple heel. A white Swoosh crosses the darker side panel above a bright lime sole.",
        features: ["Pink toe box", "Purple heel", "Lime sole"]
    },
    "jordan-1": {
        about: "This Air Jordan 1 Low SE uses a wheat colour across the upper, laces and Swoosh. Rows of stitching define the panels, and a pale midsole sits above the gum tread.",
        features: ["Wheat upper", "Tonal Swoosh", "Gum tread"]
    },
    "jordan-2": {
        about: "The Air Jordan 1 Mid brings the collar up around the ankle, giving the Wings emblem a prominent spot on the black side flap. Light blue accents connect the collar, Swoosh and toe.",
        features: ["Mid-cut collar", "Wings emblem", "Blue accents"]
    },
    "jordan-3": {
        about: "The Flight Court borrows design elements from the Air Jordan 3, 4 and 5. This pair combines olive and brown panels with a small red accent by the laces and a dark band around the heel.",
        features: ["Low-cut profile", "Layered upper", "Two-tone midsole"],
        source: "https://www.nike.com/t/jordan-flight-court-mens-shoes-0Mz8Bg"
    },
    "force-0": {
        about: "Black panels frame the white toe box and heel of the Coconut Milk Black edition. A pale Swoosh crosses the dark side panel, picking up the warm off-white shade of the sole.",
        features: ["Black overlays", "Light Swoosh", "Cream sole"]
    },
    "force-1": {
        about: "Triple Black carries the same colour from the laces through the thick Air Force 1 sole. The stitched Swoosh and layered toe panel stand out through their raised edges.",
        features: ["All-black finish", "Tonal stitching", "Low collar"]
    },
    "force-2": {
        about: "White panels, laces and a matching Swoosh give this Air Force 1 a uniform upper. A narrow strip of gum tread adds a warm contrast along the bottom of the white midsole.",
        features: ["White upper", "Tonal Swoosh", "Gum tread"]
    },
    "force-3": {
        about: "This yellow and white Air Force 1 Mid has a wide ankle strap and a second set of laces across the upper. Printed lettering near the heel and spikes under the forefoot distinguish the Off-White design.",
        features: ["Ankle strap", "Overlaid laces", "Spiked forefoot"]
    },
    "force-4": {
        about: "A burgundy Swoosh, heel tab and laces contrast with the tan upper. The darker, translucent-looking sole echoes the deep red tones around the collar.",
        features: ["Tan upper", "Burgundy accents", "Dark sole"]
    },
    "force-5": {
        about: "University Gold highlights the Swoosh and heel tab against a white Air Force 1 upper. The gold outsole creates a second stripe of colour below the thick white midsole.",
        features: ["Gold Swoosh", "White midsole", "Gold outsole"]
    },
    "addidas-0": {
        about: "Adidas introduced the Handball Spezial in 1979 for indoor handball courts. This version pairs a low white upper with subtle cream stripes, gold side lettering and a flat gum sole.",
        features: ["Indoor court origins", "Gold lettering", "Gum sole"],
        source: "https://www.adidas.com/us/go/campaign/originals/archive/spezial"
    },
    "addidas-1": {
        about: "The Cloud White Samba OG sets black Three Stripes and a black heel tab against a white base. A pale grey T-shaped panel wraps around the toe just above the gum sole.",
        features: ["Black Three Stripes", "Grey T-toe", "Gum sole"]
    },
    "addidas-2": {
        about: "Silver stripes catch the light along the sides of this white Samba OG. A matching silver heel tab and the grey toe overlay sit above a slim brown gum sole.",
        features: ["Silver stripes", "T-toe overlay", "Low profile"]
    },
    "addidas-3": {
        about: "The Chavarria Forum 84 has a high black collar with a wide strap across the ankle. Three bright red stripes angle down the side, next to a small gold emblem.",
        features: ["High-top", "Ankle strap", "Red Three Stripes"]
    },
    "addidas-4": {
        about: "A broad fold-over tongue covers the laces of this black Chavarria Jabbar Low. Gold detailing on the tongue and toe stands out against the black stripes and matching sole.",
        features: ["Fold-over tongue", "Gold detailing", "Black sole"]
    },
    "addidas-5": {
        about: "White Three Stripes cut across the dark upper of this Chavarria Jabbar Low. The oversized pale tongue folds over the laces, matching the cream sole and collar lining.",
        features: ["Contrast stripes", "Fold-over tongue", "Cream sole"]
    }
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
