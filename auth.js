(function () {
    let isLogin = true;

    function getCurrentUser() {
        const raw = localStorage.getItem("currentUser");
        if (!raw) return null;
        try {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === "object" && parsed.email) {
                return parsed;
            }
        } catch (e) {
            // Clear legacy non-JSON currentUser values
            localStorage.removeItem("currentUser");
        }
        return null;
    }

    function injectAuthStyles() {
        if (document.getElementById("retrosneaks-auth-styles")) return;
        const style = document.createElement("style");
        style.id = "retrosneaks-auth-styles";
        style.textContent = `
            .auth-overlay {
                position: fixed;
                inset: 0;
                background: rgba(0, 0, 0, 0.55);
                display: none;
                align-items: center;
                justify-content: center;
                z-index: 2000;
            }
            .auth-box {
                position: relative;
                background: white;
                padding: 30px;
                border-radius: 18px;
                width: 100%;
                max-width: 360px;
                text-align: center;
                animation: authPop 0.25s ease;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
            }
            @keyframes authPop {
                from { transform: scale(0.9); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
            }
            .auth-box h2 {
                margin-bottom: 15px;
            }
            .auth-box input {
                width: 100%;
                padding: 12px;
                border-radius: 12px;
                border: 1px solid #ddd;
                margin-bottom: 12px;
                font-size: 14px;
            }
            .auth-box button {
                width: 100%;
                padding: 12px;
                border-radius: 12px;
                border: none;
                background: black;
                color: white;
                font-size: 15px;
                cursor: pointer;
            }
            .auth-box button:hover {
                background: #222;
            }
            .auth-box .switch {
                font-size: 13px;
                margin-top: 12px;
            }
            .auth-box .switch a {
                color: black;
                font-weight: bold;
                cursor: pointer;
                margin-left: 5px;
            }
            .auth-box .close {
                position: absolute;
                right: 16px;
                top: 12px;
                font-size: 22px;
                cursor: pointer;
                line-height: 1;
            }
            .auth-profile {
                text-align: left;
                background: #f6f6f6;
                padding: 14px;
                border-radius: 12px;
                margin-bottom: 16px;
                font-size: 14px;
                line-height: 1.6;
            }
            .auth-profile p {
                margin: 0;
                word-break: break-word;
            }
            .auth-orders {
                text-align: left;
                max-height: 150px;
                overflow-y: auto;
                margin-bottom: 16px;
                font-size: 13px;
            }
            .auth-order-item {
                background: #fafafa;
                border: 1px solid #eee;
                border-radius: 10px;
                padding: 8px 10px;
                margin-bottom: 8px;
            }
            .user-icon {
                position: relative;
            }
            .user-icon.logged-in::after {
                content: "";
                position: absolute;
                top: -2px;
                right: -2px;
                width: 8px;
                height: 8px;
                background: #22c55e;
                border-radius: 50%;
                border: 1.5px solid #fff;
            }
        `;
        document.head.appendChild(style);
    }

    function injectAuthModal() {
        if (document.getElementById("authModal")) return;
        const modal = document.createElement("div");
        modal.id = "authModal";
        modal.className = "auth-overlay";
        modal.innerHTML = `
            <div class="auth-box">
                <span class="close" onclick="closeAuth()">&times;</span>
                <h2 id="authTitle">Login</h2>

                <div id="authFormSection">
                    <input type="text" placeholder="Full Name" id="authName" style="display:none">
                    <input type="email" placeholder="Email" id="authEmail">
                    <input type="text" placeholder="Address" id="authAddress" style="display:none">
                    <input type="password" placeholder="Password" id="authPassword">
                    <p id="authError" style="color:red;font-size:13px;margin-bottom:10px"></p>
                    <button id="authSubmitBtn" onclick="submitAuth()">Continue</button>
                    <p class="switch">
                        <span id="switchText">Don’t have an account?</span>
                        <a onclick="toggleAuth()">Register</a>
                    </p>
                </div>

                <div id="authProfileSection" style="display:none">
                    <div class="auth-profile">
                        <p><strong>Name:</strong> <span id="profileName"></span></p>
                        <p><strong>Email:</strong> <span id="profileEmail"></span></p>
                        <p><strong>Address:</strong> <span id="profileAddress"></span></p>
                    </div>
                    <div id="profileOrders" class="auth-orders"></div>
                    <button onclick="logoutAuth()">Logout</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        modal.addEventListener("click", function (e) {
            if (e.target.id === "authModal") closeAuth();
        });

        modal.querySelectorAll("input").forEach(function (input) {
            input.addEventListener("keydown", function (e) {
                if (e.key === "Enter") submitAuth();
            });
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && modal.style.display === "flex") {
                closeAuth();
            }
        });
    }

    function updateUserIconState() {
        const user = getCurrentUser();
        document.querySelectorAll(".user-icon").forEach(function (icon) {
            if (user) {
                icon.classList.add("logged-in");
                icon.title = "Logged in as " + (user.name || user.email);
            } else {
                icon.classList.remove("logged-in");
                icon.title = "Login / Register";
            }
        });
    }

    function renderAuthModal() {
        const user = getCurrentUser();
        const formSection = document.getElementById("authFormSection");
        const profileSection = document.getElementById("authProfileSection");
        const titleEl = document.getElementById("authTitle");

        if (user) {
            titleEl.innerText = "My Account";
            formSection.style.display = "none";
            profileSection.style.display = "block";
            document.getElementById("profileName").innerText = user.name || "-";
            document.getElementById("profileEmail").innerText = user.email || "-";
            document.getElementById("profileAddress").innerText = user.address || "-";

            const ordersEl = document.getElementById("profileOrders");
            let history = [];
            try {
                history = JSON.parse(localStorage.getItem("orderHistory")) || [];
                if (!Array.isArray(history)) history = [];
            } catch (e) {
                history = [];
            }
            const userOrders = history.filter(
                (o) => o.customer && o.customer.email && o.customer.email.toLowerCase() === user.email.toLowerCase()
            );
            if (userOrders.length === 0) {
                ordersEl.innerHTML = `<p style="color:#777;margin:0">No past orders yet.</p>`;
            } else {
                ordersEl.innerHTML = `<strong style="display:block;margin-bottom:6px">Recent Orders (${userOrders.length})</strong>` +
                    userOrders.slice(0, 5).map((o) => {
                        const count = Array.isArray(o.items) ? o.items.reduce((s, it) => s + (Number(it.qty) || 1), 0) : 0;
                        return `<div class="auth-order-item">
                            <div><strong>₹${o.total || 0}</strong> • ${count} item(s)</div>
                            <div style="color:#666;font-size:12px">${o.date || ""}</div>
                        </div>`;
                    }).join("");
            }
        } else {
            formSection.style.display = "block";
            profileSection.style.display = "none";
            titleEl.innerText = isLogin ? "Login" : "Register";
            document.getElementById("switchText").innerText = isLogin
                ? "Don’t have an account?"
                : "Already have an account?";
            document.querySelector("#authModal .switch a").innerText = isLogin
                ? "Register"
                : "Login";
            document.getElementById("authName").style.display = isLogin ? "none" : "block";
            document.getElementById("authAddress").style.display = isLogin ? "none" : "block";
        }
    }

    window.openAuth = function () {
        injectAuthStyles();
        injectAuthModal();
        document.getElementById("authError").innerText = "";
        renderAuthModal();
        document.getElementById("authModal").style.display = "flex";
    };

    window.closeAuth = function () {
        const modal = document.getElementById("authModal");
        if (modal) modal.style.display = "none";
    };

    window.toggleAuth = function () {
        isLogin = !isLogin;
        document.getElementById("authError").innerText = "";
        document.getElementById("authError").style.color = "red";
        renderAuthModal();
    };

    window.submitAuth = function () {
        const name = document.getElementById("authName").value.trim();
        const email = document.getElementById("authEmail").value.trim();
        const address = document.getElementById("authAddress").value.trim();
        const password = document.getElementById("authPassword").value.trim();
        const errorBox = document.getElementById("authError");

        errorBox.style.color = "red";

        let users = [];
        try {
            users = JSON.parse(localStorage.getItem("users")) || [];
            if (!Array.isArray(users)) users = [];
        } catch (e) {
            users = [];
        }

        if (isLogin) {
            if (!email || !password) {
                errorBox.innerText = "Please enter email and password";
                return;
            }
            const user = users.find(
                (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
            );
            if (!user) {
                errorBox.innerText = "Invalid email or password";
                return;
            }

            localStorage.setItem("currentUser", JSON.stringify(user));
            document.getElementById("authPassword").value = "";
            updateUserIconState();
            closeAuth();
        } else {
            if (!name || !email || !address || !password) {
                errorBox.innerText = "Please fill all fields";
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                errorBox.innerText = "Please enter a valid email address";
                return;
            }
            if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
                errorBox.innerText = "Account already exists";
                return;
            }

            const newUser = { name, email, address, password };
            users.push(newUser);
            localStorage.setItem("users", JSON.stringify(users));

            document.getElementById("authPassword").value = "";
            isLogin = true;
            renderAuthModal();
            errorBox.style.color = "green";
            errorBox.innerText = "Account created! Please login.";
        }
    };

    window.logoutAuth = function () {
        localStorage.removeItem("currentUser");
        isLogin = true;
        updateUserIconState();
        renderAuthModal();
    };

    window.getCurrentUser = getCurrentUser;

    function initAuth() {
        injectAuthStyles();
        injectAuthModal();
        updateUserIconState();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initAuth);
    } else {
        initAuth();
    }
})();
