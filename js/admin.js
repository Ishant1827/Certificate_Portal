function togglePassword() {

    const password = document.getElementById("password");
    const icon = document.querySelector(".toggle-password");

    if (password.type === "password") {
        password.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        password.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }

}

function login() {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    const ADMIN_USERNAME = "Ishant1827";
    const ADMIN_PASSWORD = "Indigo@1827";

    if (username === "" || password === "") {
        error.innerText = "Please enter Username and Password.";
        return;
    }

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {

        // Login Session
        sessionStorage.setItem("adminLoggedIn", "true");
        sessionStorage.setItem("adminName", username);

        // Redirect
        window.location.href = "dashboard.html";

    } else {

        error.innerText = "Invalid Username or Password.";

    }

}

// Enter Key Login
document.getElementById("password").addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        login();
    }

});