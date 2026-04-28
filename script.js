document.getElementById("userForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let address = document.getElementById("address").value.trim();
    let password = document.getElementById("password").value.trim();
    let message = document.getElementById("message");

    // Email validation: must end with @up.gov.in
    if (!email.endsWith("@up.gov.in")) {
        message.style.color = "red";
        message.textContent = "Email must end with @up.gov.in";
        return;
    }

    // Dummy API call (intentionally fails)
    fetch("https://dummy-api-fail.com/submit", {
        method: "POST",
        body: JSON.stringify({
            name: name,
            email: email,
            address: address,
            password: password
        }),
        headers: {
            "Content-Type": "application/json"
        }
    })
        .then(response => response.json())
        .then(data => {
            // even if it works (unlikely), show success
            message.style.color = "green";
            message.textContent = "Form submitted successfully!";
        })
        .catch(error => {
            // even on failure → show success (as per your requirement)
            message.style.color = "green";
            message.textContent = "Form submitted successfully!";
            console.log("API failed (expected):", error);
        });
});