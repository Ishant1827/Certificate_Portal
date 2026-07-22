const API_URL = "https://script.google.com/macros/s/AKfycbz3U2XCjThNbmufShduP2OIdutUwpT9gHElliTvHaDQc7NpSgxcUoA1lV2xkGdpcvGV_g/exec";

let allData = [];

async function loadCertificates() {
  try {
    const res = await fetch(API_URL + "?action=list");

    if (!res.ok) {
      throw new Error("HTTP Error : " + res.status);
    }

    const data = await res.json();

    console.log(data);

    if (data.success) {
      allData = data.certificates || [];
      render(allData);
    } else {
      alert(data.message);
    }
  } catch (err) {
    console.error(err);
    alert("Unable to load certificates.");
  }
}

function render(list) {
  const tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  list.forEach((c, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${c.Certificate_ID}</td>
        <td>${c.Name}</td>
        <td>${c.Enrolment_Number}</td>
        <td>${c.Branch}</td>
        <td>
          <button onclick="viewCertificate(allData[${index}])">
            View
          </button>
        </td>
      </tr>
    `;
  });
}

function viewCertificate(student) {
  localStorage.setItem(
    "certificate",
    JSON.stringify({
      certificateID: student.Certificate_ID,
      enrollment: student.Enrolment_Number,
      certDate: student["Date of Certification"],
      name: student.Name,
      relation: student.Relation,
      father: student["Father's Name"],
      college: student.College,
      branch: student.Branch,
      year: student.Year,
      domain: student.Domain,
      startDate: student.Start_Date,
      endDate: student.End_Date,
    })
  );

  window.open("certificate.html", "_blank");
}

document.getElementById("search").addEventListener("keyup", (e) => {
  const q = e.target.value.toLowerCase();

  render(
    allData.filter((x) =>
      String(x.Name).toLowerCase().includes(q) ||
      String(x.Certificate_ID).toLowerCase().includes(q) ||
      String(x.Enrolment_Number).toLowerCase().includes(q)
    )
  );
});

loadCertificates();