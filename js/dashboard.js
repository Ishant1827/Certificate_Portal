// =========================
// API URL
// =========================

const API_URL =
"https://script.google.com/macros/s/AKfycbzWvZqq3iEMnyEOHn10pdqOYpDvYLgzxDBDIKdmysBW9u3FRNhOpwXnmZ2XLsPn0vHhaw/exec";


// =========================
// Login Protection
// =========================

if (sessionStorage.getItem("adminLoggedIn") !== "true") {

    window.location.href = "admin-login.html";

}


// =========================
// Show Admin Name
// =========================

const adminName = sessionStorage.getItem("adminName") || "Admin";

document.getElementById("adminName").innerHTML =
`<i class="fa-solid fa-user"></i> Welcome, ${adminName}`;



// =========================
// Load Dashboard Statistics
// =========================

async function loadStats() {

    try {

        const response = await fetch(API_URL + "?action=stats");

        const data = await response.json();

        if (data.success) {

            document.getElementById("totalStudents").innerText =
                data.totalStudents;

            document.getElementById("totalCertificates").innerText =
                data.totalCertificates;

        }

        else {

            alert(data.message || "Unable to load statistics.");

        }

    }

    catch (err) {

        console.error(err);

        alert("Unable to connect to server.");

    }

}

loadStats();



// =========================
// Logout
// =========================

function logout() {

    if (confirm("Are you sure you want to logout?")) {

        sessionStorage.clear();

        window.location.href = "admin-login.html";

    }

}