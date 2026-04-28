const form = document.getElementById("userForm");
const password = document.getElementById("password");
const strength = document.getElementById("strength");
const toggle = document.getElementById("togglePassword");
const message = document.getElementById("message");

let generatedOTP = "";

/*function sum(x, y) {

    result = x + y;

    console.log(result)

}

sum(20, 30);
*/

function changeColor(event) {

    console.log(event)

    event.target.style.backgroundColor = "yellow";

}


// 🔒 Password strength checker
password.addEventListener("input", () => {
    let val = password.value;
    let score = 0;

    if (val.length > 6) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    const levels = ["Weak", "Medium", "Strong", "Very Strong"];
    strength.textContent = levels[score - 1] || "";
});

// 👁️ Show/Hide Password
toggle.addEventListener("click", () => {
    password.type = password.type === "password" ? "text" : "password";
});

// 📩 Form Submit
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let address = document.getElementById("address").value;

    if (!email.endsWith("@up.gov.in")) {
        message.textContent = "Email must end with @up.gov.in";
        message.style.color = "red";
        return;
    }

    // 💾 Store in localStorage
    localStorage.setItem("userData", JSON.stringify({ name, email, address }));

    // 🔢 Generate OTP
    generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
    console.log("OTP (for testing):", generatedOTP);

    document.getElementById("otpSection").classList.remove("hidden");

    // 🔗 Call backend (Node.js)
    try {
        await fetch("http://localhost:3000/send-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, otp: generatedOTP })
        });
    } catch (err) {
        console.log("Backend not connected yet");
    }
});

// ✅ Verify OTP
document.getElementById("verifyOtp").addEventListener("click", () => {
    let entered = document.getElementById("otp").value;

    if (entered === generatedOTP) {
        message.style.color = "green";
        message.textContent = "Registration successful!";
    } else {
        message.style.color = "red";
        message.textContent = "Invalid OTP";
    }
});