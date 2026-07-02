// ===============================
// Sidebar
// ===============================

function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("open");
}

// ===============================
// Elements
// ===============================

const modal = document.getElementById("loginModal");
const connectBtn = document.getElementById("connectBtn");
const loginBtn = document.getElementById("loginBtn");
const tokenInput = document.getElementById("apiToken");

// ===============================
// Open Login Popup
// ===============================

connectBtn.addEventListener("click", () => {

    // Already connected
    if (connectBtn.innerText === "Connected") {
        return;
    }

    modal.style.display = "flex";

});

// ===============================
// Close Popup
// ===============================

window.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.style.display = "none";

    }

});

// ===============================
// Login
// ===============================

loginBtn.addEventListener("click", () => {

    const token = tokenInput.value.trim();

    if (!token) {

        alert("Please enter your Deriv API Token");
        return;

    }

    loginBtn.disabled = true;
    loginBtn.innerHTML = "Connecting...";

    connectDeriv(token);

});

// ===============================
// Press Enter = Login
// ===============================

tokenInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {

        loginBtn.click();

    }

});