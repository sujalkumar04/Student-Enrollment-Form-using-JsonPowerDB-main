// ============================================================
//  Student Enrollment Form - Application Logic
//  Database: SCHOOL-DB | Relation: STUDENT-TABLE | PK: Roll-No
// ============================================================

// *** PASTE YOUR JsonPowerDB CONNECTION TOKEN BELOW ***
var connToken = "YOUR_CONNECTION_TOKEN_HERE";

// JPDB API base URL and endpoints
var jpdbBaseURL = "http://api.login2explore.com:5577";
var jpdbIRL = "/api/irl";
var jpdbIML = "/api/iml";

// Database and relation names
var dbName = "SCHOOL-DB";
var relName = "STUDENT-TABLE";

// Stores the record number (needed for UPDATE)
var currentRecNo = "";

// ============================================================
//  TOKEN CHECK — ensure user configured connection token
// ============================================================
function checkToken() {
    if (connToken === "" || connToken === "YOUR_CONNECTION_TOKEN_HERE" || connToken === undefined) {
        alert("⚠️ Connection Token Required!\n\nPlease configure your JsonPowerDB connection token in 'index.js' at line 7 to perform database operations.");
        resetForm();
        return false;
    }
    return true;
}

// ============================================================
//  PAGE LOAD — initialize form when DOM is ready
// ============================================================
$(document).ready(function () {
    // Reset form to initial state
    resetForm();

    // Listen for Roll-No field losing focus
    $("#rollNo").on("focusout", function () {
        getRollNo();
    });
});

// ============================================================
//  GET ROLL NO — check if Roll-No exists when user leaves field
// ============================================================
function getRollNo() {
    var rollNoVal = $("#rollNo").val();
    if (rollNoVal === "" || rollNoVal === undefined) {
        // Roll-No is empty, do nothing
        return;
    }

    if (!checkToken()) {
        return;
    }

    // Check in JPDB
    var getRequest = createGET_BY_KEYRequest(
        connToken,
        dbName,
        relName,
        JSON.stringify({ "Roll-No": rollNoVal })
    );

    jQuery.ajaxSetup({ async: false });
    var resJsonObj;
    try {
        resJsonObj = executeCommandAtGivenBaseUrl(
            getRequest,
            jpdbBaseURL,
            jpdbIRL
        );
    } catch (e) {
        jQuery.ajaxSetup({ async: true });
        alert("⚠️ API Request Failed!\n\nCould not connect to JsonPowerDB. Please check your network and DB configuration.");
        resetForm();
        return;
    }
    jQuery.ajaxSetup({ async: true });

    if (!resJsonObj || resJsonObj.status === undefined) {
        alert("⚠️ Request Failed!\n\nJsonPowerDB returned an invalid or empty response. Please verify your token and database credentials.");
        resetForm();
        return;
    }

    // If status is 400 → Roll-No NOT found → new student
    if (resJsonObj.status === 400) {
        // Enable all fields for new entry
        $("#fullName").prop("disabled", false);
        $("#className").prop("disabled", false);
        $("#birthDate").prop("disabled", false);
        $("#address").prop("disabled", false);
        $("#enrollmentDate").prop("disabled", false);

        // Enable Save and Reset, keep Update disabled
        $("#btnSave").prop("disabled", false);
        $("#btnReset").prop("disabled", false);
        $("#btnUpdate").prop("disabled", true);

        // Move cursor to Full Name
        $("#fullName").focus();

    } else if (resJsonObj.status === 200) {
        // Roll-No EXISTS → fill form with existing data

        // Disable Roll-No since it already exists
        $("#rollNo").prop("disabled", true);

        // Parse the record data from response
        var data = JSON.parse(resJsonObj.data);
        var record = data.record;

        // Store the record number for UPDATE
        currentRecNo = data.rec_no;

        // Fill form fields with existing values
        $("#fullName").val(record["Full-Name"]);
        $("#className").val(record["Class"]);
        $("#birthDate").val(record["Birth-Date"]);
        $("#address").val(record["Address"]);
        $("#enrollmentDate").val(record["Enrollment-Date"]);

        // Enable all detail fields for editing
        $("#fullName").prop("disabled", false);
        $("#className").prop("disabled", false);
        $("#birthDate").prop("disabled", false);
        $("#address").prop("disabled", false);
        $("#enrollmentDate").prop("disabled", false);

        // Enable Update and Reset, keep Save disabled
        $("#btnUpdate").prop("disabled", false);
        $("#btnReset").prop("disabled", false);
        $("#btnSave").prop("disabled", true);

        // Move cursor to Full Name
        $("#fullName").focus();
    } else {
        alert("⚠️ Database Error (Status " + resJsonObj.status + ")!\n\nMessage: " + (resJsonObj.message || "Unknown error occurred."));
        resetForm();
    }
}

// ============================================================
//  VALIDATE FORM — check that no field is empty
// ============================================================
function validateData() {
    var rollNo = $("#rollNo").val();
    if (rollNo === "" || rollNo === undefined) {
        alert("Roll No is required!");
        $("#rollNo").focus();
        return "";
    }

    var fullName = $("#fullName").val();
    if (fullName === "" || fullName === undefined) {
        alert("Full Name is required!");
        $("#fullName").focus();
        return "";
    }

    var className = $("#className").val();
    if (className === "" || className === undefined) {
        alert("Class is required!");
        $("#className").focus();
        return "";
    }

    var birthDate = $("#birthDate").val();
    if (birthDate === "" || birthDate === undefined) {
        alert("Birth Date is required!");
        $("#birthDate").focus();
        return "";
    }

    var address = $("#address").val();
    if (address === "" || address === undefined) {
        alert("Address is required!");
        $("#address").focus();
        return "";
    }

    var enrollmentDate = $("#enrollmentDate").val();
    if (enrollmentDate === "" || enrollmentDate === undefined) {
        alert("Enrollment Date is required!");
        $("#enrollmentDate").focus();
        return "";
    }

    // Build JSON string with all field values
    var jsonStrObj = {
        "Roll-No": rollNo,
        "Full-Name": fullName,
        "Class": className,
        "Birth-Date": birthDate,
        "Address": address,
        "Enrollment-Date": enrollmentDate
    };

    return JSON.stringify(jsonStrObj);
}

// ============================================================
//  SAVE STUDENT — insert new record using PUT request
// ============================================================
function saveStudent() {
    if (!checkToken()) {
        return;
    }
    var jsonStr = validateData();
    if (jsonStr === "") {
        return; // Validation failed
    }

    // Create PUT request
    var putRequest = createPUTRequest(
        connToken,
        jsonStr,
        dbName,
        relName
    );

    // Execute PUT request
    jQuery.ajaxSetup({ async: false });
    var resJsonObj;
    try {
        resJsonObj = executeCommandAtGivenBaseUrl(
            putRequest,
            jpdbBaseURL,
            jpdbIML
        );
    } catch (e) {
        jQuery.ajaxSetup({ async: true });
        alert("⚠️ Save Failed!\n\nCould not connect to JsonPowerDB server. Please verify your network connections.");
        resetForm();
        return;
    }
    jQuery.ajaxSetup({ async: true });

    if (resJsonObj && resJsonObj.status === 200) {
        alert("Student record saved successfully!");
    } else {
        alert("Error saving record. Message: " + (resJsonObj ? resJsonObj.message : "Unknown error"));
    }

    // Reset form after save
    resetForm();
}

// ============================================================
//  UPDATE STUDENT — update existing record using UPDATE request
// ============================================================
function updateStudent() {
    if (!checkToken()) {
        return;
    }
    var jsonStr = validateData();
    if (jsonStr === "") {
        return; // Validation failed
    }

    // Create UPDATE request using stored record number
    var updateRequest = createUPDATERecordRequest(
        connToken,
        jsonStr,
        dbName,
        relName,
        currentRecNo
    );

    // Execute UPDATE request
    jQuery.ajaxSetup({ async: false });
    var resJsonObj;
    try {
        resJsonObj = executeCommandAtGivenBaseUrl(
            updateRequest,
            jpdbBaseURL,
            jpdbIML
        );
    } catch (e) {
        jQuery.ajaxSetup({ async: true });
        alert("⚠️ Update Failed!\n\nCould not connect to JsonPowerDB server. Please verify your network connections.");
        resetForm();
        return;
    }
    jQuery.ajaxSetup({ async: true });

    if (resJsonObj && resJsonObj.status === 200) {
        alert("Student record updated successfully!");
    } else {
        alert("Error updating record. Message: " + (resJsonObj ? resJsonObj.message : "Unknown error"));
    }

    // Reset form after update
    resetForm();
}

// ============================================================
//  RESET FORM — restore form to initial default state
// ============================================================
function resetForm() {
    // Clear all input fields
    $("#rollNo").val("");
    $("#fullName").val("");
    $("#className").val("");
    $("#birthDate").val("");
    $("#address").val("");
    $("#enrollmentDate").val("");

    // Enable only Roll-No field
    $("#rollNo").prop("disabled", false);

    // Disable all other fields
    $("#fullName").prop("disabled", true);
    $("#className").prop("disabled", true);
    $("#birthDate").prop("disabled", true);
    $("#address").prop("disabled", true);
    $("#enrollmentDate").prop("disabled", true);

    // Disable all buttons
    $("#btnSave").prop("disabled", true);
    $("#btnUpdate").prop("disabled", true);
    $("#btnReset").prop("disabled", true);

    // Set cursor on Roll-No field
    $("#rollNo").focus();

    // Clear stored record number
    currentRecNo = "";
}
