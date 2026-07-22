const API_URL = "https://script.google.com/macros/s/AKfycby3tVhSif1p0Z8r_BVsdbDZLXwqfpYXEp7-JCzXQrcXXIRsvfINTXb6zVQgn8OLP5MaeQ/exec";

function formatDate(dateString) {

    if (!dateString) return "";

    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
        return dateString;
    }

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}

async function searchCertificate() {

    const search = document.getElementById("searchInput").value.trim();

    if (search === "") {
        alert("Please enter Certificate ID or Enrollment Number.");
        return;
    }

    try {

        const response = await fetch(
            API_URL + "?search=" + encodeURIComponent(search)
        );

        const result = await response.json();

        if (!result.success) {

            alert("Certificate Not Found!");

            document.getElementById("resultSection").style.display = "none";

            return;
        }

        const s = result.student;

        document.getElementById("resultSection").style.display = "block";

        // Student Name + Relation + Father's Name
        document.getElementById("name").innerText =
            `${s["Name"] || ""} ${(s["Relation"] || "").toUpperCase()} ${s["Father's Name"] || ""}`;

        // Father's Name (agar HTML me field rakhi hai to ye bhi show hoga)
        const father = document.getElementById("fatherName");
        if (father) {
            father.innerText = s["Father's Name"] || "";
        }

        document.getElementById("college").innerText = s["College"] || "";
        document.getElementById("branch").innerText = s["Branch"] || "";
        document.getElementById("year").innerText = s["Year"] || "";
        document.getElementById("enrollment").innerText = s["Enrolment_Number"] || "";
        document.getElementById("domain").innerText = s["Domain"] || "";
        document.getElementById("duration").innerText = s["Duration"] || "";

        document.getElementById("startDate").innerText =
            formatDate(s["Start_Date"]);

        document.getElementById("endDate").innerText =
            formatDate(s["End_Date"]);

        document.getElementById("certificateId").innerText =
            s["Certificate_ID"] || "";

        document.getElementById("certificateDate").innerText =
            formatDate(
                s["Date of Certification"] ||
                s["Date of Certification "]
            );

    }
    catch (error) {

        console.error(error);

        alert("Unable to connect to the server.");

    }

}

// Press Enter to Search
document.getElementById("searchInput").addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        searchCertificate();
    }

});