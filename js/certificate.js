// ===============================
// Get Certificate Data
// ===============================

const data = JSON.parse(localStorage.getItem("certificate"));

if (!data) {
    alert("No certificate data found.");
    window.close();
}

// ===============================
// Date Format
// ===============================

function formatDate(date) {
    if (!date) return "";

    const d = new Date(date);

    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();

    return `${day}/${month}/${year}`;
}

// ===============================
// Fill Certificate
// ===============================

document.getElementById("certificateID").innerText =
    data.certificateID || "";

document.getElementById("enrollment").innerText =
    data.enrollment || "";

document.getElementById("date").innerText =
    formatDate(data.certDate);

// ===============================
// Student Name (Auto Fit)
// ===============================

const fullName =
    `${data.name} ${data.relation} ${data.father}`.toUpperCase();

const nameBox = document.getElementById("studentName");

nameBox.innerText = fullName;
nameBox.style.whiteSpace = "nowrap";
nameBox.style.overflow = "hidden";

let fontSize = 28;

nameBox.style.fontSize = fontSize + "px";

while (
    nameBox.scrollWidth > nameBox.clientWidth &&
    fontSize > 16
) {
    fontSize--;
    nameBox.style.fontSize = fontSize + "px";
}

// ===============================
// Remaining Fields
// ===============================

document.getElementById("college").innerText =
    data.college || "";

document.getElementById("branch").innerText =
    data.branch || "";

document.getElementById("year").innerText =
    data.year || "";

document.getElementById("domain").innerText =
    data.domain || "";

document.getElementById("startDate").innerText =
    formatDate(data.startDate);

document.getElementById("endDate").innerText =
    formatDate(data.endDate);