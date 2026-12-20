(function () {
    function ensureDrawerDOM() {
        if (document.getElementById("cartDrawer")) return;
        const overlay = document.createElement("div");
        overlay.id = "cartDrawer";
        overlay.className = "drawer-overlay";
        overlay.innerHTML = `
            <div class="drawer-panel" role="dialog" aria-modal="true" aria-label="Shopping Cart">
                <div class="drawer-header">
                    <h3>Your Cart (<span id="drawerCount">0</span>)</h3>
                    <button class="drawer-close" onclick="closeCartDrawer()" aria-label="Close Cart">&times;</button>
                </div>
                <div id="drawerItems" class="drawer-items"></div>
                <div class="drawer-footer">
                    <div class="drawer-total">
                        <span>Subtotal</span>
                        <span>₹<span id="drawerSubtotal">0</span></span>
                    </div>
                    <button class="drawer-cta" onclick="window.location.href='cart.html'">View Cart & Checkout</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        overlay.addEventListener("click", function (e) {
            if (e.target.id === "cartDrawer") closeCartDrawer();
        });
    }

    function renderCartDrawer() {
        ensureDrawerDOM();
        const cart = typeof getCart === "function" ? getCart() : JSON.parse(localStorage.getItem("cart") || "[]");
        const itemsEl = document.getElementById("drawerItems");
        const countEl = document.getElementById("drawerCount");
        const subEl = document.getElementById("drawerSubtotal");

        let totalQty = 0;
        let subtotal = 0;
        cart.forEach((p) => {
            const q = Number(p.qty) || 1;
            totalQty += q;
            subtotal += (Number(p.price) || 0) * q;
        });

        countEl.innerText = totalQty;
        subEl.innerText = subtotal;

        const navBadge = document.getElementById("cartCount");
        if (navBadge) navBadge.innerText = totalQty;

        if (cart.length === 0) {
            itemsEl.innerHTML = `<p style="color:#666;text-align:center;margin-top:40px">Your cart is empty 🛒</p>`;
            return;
        }

        itemsEl.innerHTML = cart.map((p, idx) => `
            <div class="drawer-item">
                <img src="${p.img}" alt="${p.name}">
                <div>
                    <div style="font-size:13px;font-weight:bold;line-height:1.3">${p.name}</div>
                    <div style="font-size:12px;color:#666">Size: ${p.size} • ₹${p.price}</div>
                    <div class="drawer-qty">
                        <button onclick="drawerUpdateQty(${idx}, -1)">-</button>
                        <span style="font-size:13px">${p.qty || 1}</span>
                        <button onclick="drawerUpdateQty(${idx}, 1)">+</button>
                    </div>
                </div>
                <button onclick="drawerRemoveItem(${idx})" style="background:none;border:none;color:#999;cursor:pointer;font-size:16px" aria-label="Remove item">✖</button>
            </div>
        `).join("");
    }

    window.drawerUpdateQty = function (idx, delta) {
        const cart = getCart();
        if (!cart[idx]) return;
        const nextQty = (Number(cart[idx].qty) || 1) + delta;
        if (nextQty <= 0) {
            cart.splice(idx, 1);
        } else {
            cart[idx].qty = nextQty;
        }
        saveCart(cart);
        renderCartDrawer();
    };

    window.drawerRemoveItem = function (idx) {
        const cart = getCart();
        cart.splice(idx, 1);
        saveCart(cart);
        renderCartDrawer();
    };

    window.openCartDrawer = function (e) {
        if (e) e.preventDefault();
        renderCartDrawer();
        document.getElementById("cartDrawer").classList.add("open");
    };

    window.closeCartDrawer = function () {
        const el = document.getElementById("cartDrawer");
        if (el) el.classList.remove("open");
    };

    window.renderCartDrawer = renderCartDrawer;
})();
