const SHEET_NAME = "Certificate Database";

function doGet(e) {

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  const headers = data[0];

  // ===========================
  // LIST ALL CERTIFICATES
  // ===========================
  if (e.parameter.action == "list") {

    const certificates = [];

    for (let i = 1; i < data.length; i++) {

      const row = data[i];
      const student = {};

      headers.forEach((h, index) => {
        student[h] = row[index];
      });

      certificates.push(student);

    }

    return output({
      success: true,
      certificates: certificates
    });

  }

  // ===========================
  // SEARCH CERTIFICATE
  // ===========================
  const search = (e.parameter.search || "")
    .toString()
    .trim()
    .toLowerCase();

  if (search == "") {

    return output({
      success: false,
      message: "Empty Search"
    });

  }

  for (let i = 1; i < data.length; i++) {

    const row = data[i];
    const student = {};

    headers.forEach((h, index) => {
      student[h] = row[index];
    });

    if (
      String(student.Certificate_ID).toLowerCase() == search ||
      String(student.Enrolment_Number).toLowerCase() == search
    ) {

      return output({
        success: true,
        student: student
      });

    }

  }

  return output({
    success: false,
    message: "Certificate Not Found"
  });

}

function output(obj) {

  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);

}