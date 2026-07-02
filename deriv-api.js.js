// ===============================
// Deriv API Configuration
// ===============================

const APP_ID = "33IezdNdc93IlpC2Umm3W";
let ws = null;

// ===============================
// Connect to Deriv
// ===============================

function connectDeriv(token) {

    // Remove extra spaces
    token = token.trim();

    document.getElementById("loginStatus").innerHTML = "Connecting...";

    ws = new WebSocket(
        `wss://ws.derivws.com/websockets/v3?app_id=${APP_ID}`
    );

    ws.onopen = () => {

        ws.send(JSON.stringify({
            authorize: token
        }));

    };

    ws.onmessage = (event) => {

        const data = JSON.parse(event.data);

        console.log("Deriv Response:", data);

        // Error
        if (data.error) {

            document.getElementById("loginStatus").innerHTML =
                "❌ " + data.error.message;

            return;

        }

        // Login Success
        if (data.msg_type === "authorize") {

            // Balance
            document.querySelector(".balance").textContent =
                data.authorize.balance + " " +
                data.authorize.currency;

            // Button
            document.getElementById("connectBtn").textContent =
                "Connected";

            // Status
            document.getElementById("loginStatus").innerHTML =
                "✅ Login Successful";

            // Close Popup
            setTimeout(() => {

                const modal =
                    document.getElementById("loginModal");

                modal.style.display = "none";

            }, 800);

        }

    };

    ws.onerror = () => {

        document.getElementById("loginStatus").innerHTML =
            "❌ Connection Error";

    };

    ws.onclose = () => {

        console.log("WebSocket Closed");

    };

}