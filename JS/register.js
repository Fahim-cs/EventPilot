
// ================= PASSWORD SHOW / HIDE =================

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";
        togglePassword.textContent = "Hide";

    } else {

        passwordInput.type = "password";
        togglePassword.textContent = "Show";

    }

});


// ================= REGISTRATION FORM =================

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get input values
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;
    const terms = document.getElementById("terms").checked;


    // Validate full name
    if (fullName.length < 2) {

        alert("Please enter your full name.");
        return;

    }


    // Validate password length
    if (password.length < 8) {

        alert("Password must contain at least 8 characters.");
        return;

    }


    // Validate password number
    if (!/\d/.test(password)) {

        alert("Password must contain at least one number.");
        return;

    }


    // Validate terms
    if (!terms) {

        alert("Please accept the Terms of Service.");
        return;

    }


    // Save user information
    const user = {
        fullName: fullName,
        email: email
    };

    localStorage.setItem("loggedInUser", JSON.stringify(user));


    // Redirect to Dashboard
    window.location.href = "dashboard.html";

});
