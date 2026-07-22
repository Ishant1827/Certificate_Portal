const API_URL =
"https://script.google.com/macros/s/AKfycbzWvZqq3iEMnyEOHn10pdqOYpDvYLgzxDBDIKdmysBW9u3FRNhOpwXnmZ2XLsPn0vHhaw/exec";

if (sessionStorage.getItem("adminLoggedIn") !== "true") {
    location.href = "admin-login.html";
}

function logout() {
    sessionStorage.clear();
    location.href = "admin-login.html";
}

document.getElementById("certificateForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const formData = {

        name: name.value,
        relation: relation.value,
        father: father.value,
        college: college.value,
        branch: branch.value,
        year: year.value,
        enrollment: enrollment.value,
        domain: domain.value,
        duration: duration.value,
        startDate: startDate.value,
        endDate: endDate.value,
        certDate: certDate.value

    };

    try {

        const res = await fetch(API_URL, {

            method: "POST",

            body: JSON.stringify(formData)

        });

        const data = await res.json();

if (data.success) {

    formData.certificateID = data.certificateID;

    localStorage.setItem("certificate", JSON.stringify(formData));

    window.open("certificate.html", "_blank");

    document.getElementById("certificateForm").reset();

} else {

            alert(data.message);

        }

    } catch (err) {

        alert("Server Error");

        console.log(err);

    }

});