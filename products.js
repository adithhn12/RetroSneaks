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

function getCart() {
    try {
        const parsed = JSON.parse(localStorage.getItem("cart"));
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function getCartTotalItems() {
    return getCart().reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
}

function addCartItem(item) {
    const cart = getCart();
    const existing = cart.find((c) => c.name === item.name && c.size === item.size);
    if (existing) {
        existing.qty = (Number(existing.qty) || 1) + (Number(item.qty) || 1);
    } else {
        cart.push({
            id: item.id || null,
            name: item.name,
            img: item.img,
            price: Number(item.price),
            size: item.size,
            qty: Number(item.qty) || 1
        });
    }
    saveCart(cart);
    return cart;
}
