# Student Enrollment Form using JsonPowerDB

---

## Title of the Project

**Student Enrollment Form using JsonPowerDB**

---

## Description

This project is a premium **Student Enrollment Form** web application developed using **HTML**, **Bootstrap**, **Custom CSS**, **JavaScript**, **jQuery**, and **JsonPowerDB (JPDB)**.

The form allows users to perform **CRUD (Create, Read, Update, Delete) operations** on student records stored in a JsonPowerDB database. It provides a modern, responsive, and visually appealing interface utilizing glassmorphism styling, clean animations, and a rich dark mode background.

- **Roll-No** acts as the **Primary Key** for uniquely identifying each student record.
- The form dynamically checks whether a Roll-No already exists in the database.
- If the Roll-No is new, the user can **save** a new record.
- If the Roll-No already exists, the user can **update** the existing record.

### Database Details

| Property          | Value              |
|-------------------|--------------------|
| **Database Name** | `SCHOOL-DB`        |
| **Relation Name** | `STUDENT-TABLE`    |
| **Primary Key**   | `Roll-No`          |

### Input Fields

| Field             | Type   |
|-------------------|--------|
| Roll-No           | Text   |
| Full-Name         | Text   |
| Class             | Text   |
| Birth-Date        | Date   |
| Address           | Text   |
| Enrollment-Date   | Date   |

---

## Benefits of using JsonPowerDB

JsonPowerDB (JPDB) is a high-performance, creative, and disruptive multi-mode DBMS. Here are the key benefits:

- **Simple and Lightweight** — Minimal setup required; no heavy installations or configurations needed.
- **High Performance** — Real-time, fast data processing with low development cost.
- **REST API Based** — All database operations are performed via simple HTTP REST API calls.
- **Easy CRUD Operations** — Straightforward commands for Insert (PUT), Retrieve (GET), Update, and Delete operations.
- **Schema-Free** — No need to define schemas beforehand; data can be inserted in any JSON format.
- **Serverless Support** — Reduces the need for complex server-side programming.
- **Fast Development** — Minimizes development time by eliminating boilerplate backend code.
- **Easy Integration with Frontend** — Seamlessly integrates with HTML, JavaScript, and jQuery using the `jpdb-commons.js` library.
- **Multi-Mode Database** — Supports Key-Value, Document, and RDBMS modes simultaneously.
- **Built-in Server-Side Scripting** — Reduces dependency on external server-side technologies.

---

## Release History

- **v1.1.0** (Current Release)
  - Upgraded the design system to a modern, custom glassmorphic stylesheet (`index.css`).
  - Integrated Google Font 'Outfit' for refined typography.
  - Added connection token safety validation in JavaScript to alert users if the token is not configured.
  - Included robust try-catch blocks to handle API connection timeouts and network errors gracefully.
- **v1.0.0** (Initial Release)
  - Student Enrollment Form with Save, Update, and Reset functionality.
  - JsonPowerDB integration for backend database operations.
  - Form validation and primary key checking.
  - Responsive dark-themed UI with Bootstrap.

> 📌 **GitHub Repository:**
> [Student-Enrollment-Form-using-JsonPowerDB-main](https://github.com/sujalkumar04/Student-Enrollment-Form-using-JsonPowerDB-main)

---

## Illustrations

> *Replace the placeholders below with actual screenshots after running the project.*

### 1. Initial Form State (Page Load)

![Initial Form State](screenshots/initial-state.png)

*On page load, only the Roll-No field is enabled. All other fields and buttons are disabled.*

---

### 2. New Student — Save Mode

![Save Mode](screenshots/save-mode.png)

*When a new Roll-No is entered, the form enables all fields along with the Save and Reset buttons.*

---

### 3. Existing Student — Update Mode

![Update Mode](screenshots/update-mode.png)

*When an existing Roll-No is entered, the form fetches and displays the student data. Update and Reset buttons are enabled.*

---

### 4. Validation Alert

![Validation Alert](screenshots/validation-alert.png)

*If any required field is left empty, an alert is shown and the cursor focuses on that field.*

---

### 5. Successful Save / Update

![Success Alert](screenshots/success-alert.png)

*After a successful save or update, a confirmation alert is displayed and the form resets.*

---

## Scope of Functionalities

This project covers the following functionalities:

- ✅ **Save Student Data** — Insert new student records into JsonPowerDB using the PUT command.
- ✅ **Update Existing Student Data** — Modify existing records using the UPDATE command with the stored record number.
- ✅ **Reset Form** — Clear all fields and restore the form to its default initial state.
- ✅ **Validation Support** — Ensure no field is left empty before saving or updating; alert the user and focus on the empty field.
- ✅ **Primary Key Checking** — Automatically check if the entered Roll-No already exists in the database using the GET_BY_KEY command.
- ✅ **Database Integration** — Full integration with JsonPowerDB for real-time backend operations without any server-side code.
- ✅ **Smart Form Behavior** — Dynamically enable/disable fields and buttons based on whether the student is new or existing.

---

## Examples of Use

### Adding a New Student

1. Open `index.html` in your browser.
2. The form loads with only the **Roll-No** field enabled.
3. Enter a Roll-No (e.g., `101`) and press **Tab** or click outside the field.
4. The system checks the database:
   - Since `101` does not exist, the form enables all other fields.
   - The **Save** and **Reset** buttons become active.
5. Fill in the student details:
   ```
   Full-Name       : Sujal Kumar
   Class           : 10th
   Birth-Date      : 2008-03-15
   Address         : 45 Park Avenue, Delhi
   Enrollment-Date : 2024-04-01
   ```
6. Click the **Save** button.
7. A success alert appears: *"Student record saved successfully!"*
8. The form resets to its initial state.

### Updating an Existing Student

1. Enter the same Roll-No (`101`) and press **Tab**.
2. The system detects that the record exists and fetches the data.
3. All fields are populated with the existing values.
4. The **Update** and **Reset** buttons become active; the **Save** button is disabled.
5. Modify any field (e.g., change Class from `10th` to `11th`).
6. Click the **Update** button.
7. A success alert appears: *"Student record updated successfully!"*
8. The form resets to its initial state.

---

## Project Status

✅ **Completed and Functional**

The project has been fully developed and tested. All features — including Save, Update, Reset, Validation, and Primary Key checking — are working as expected with JsonPowerDB integration.

---

## Sources

- [JsonPowerDB Official Website](https://login2explore.com/jpdb/)
- [Login2Xplore — JPDB Resources & Documentation](https://login2explore.com/)
- [Bootstrap Documentation](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [jQuery Documentation](https://api.jquery.com/)
- [jQuery CDN](https://ajax.googleapis.com/ajax/libs/jquery/3.5.1/jquery.min.js)
- [JPDB Commons JS Library](https://login2explore.com/jpdb/resources/js/0.0.3/jpdb-commons.js)

---

## Other Information

- 🎓 This is a **beginner-friendly** project designed to help students learn how to integrate a frontend form with a NoSQL database using simple REST API calls.
- 📘 Developed as part of the **Login2Xplore JsonPowerDB Micro Project** course.
- 🛠️ No server-side programming or complex backend setup is required — JsonPowerDB handles all database operations via its REST API.
- 📂 The project consists of **four files**: `index.html`, `index.css`, `index.js`, and `README.md`, making it easy to understand and deploy.
- 🔑 To use this project, you need a **JsonPowerDB connection token** from [Login2Xplore](https://login2explore.com/). Replace `YOUR_CONNECTION_TOKEN_HERE` in `index.js` with your actual token.

---

> **Note:** This project is submitted as a part of the Login2Xplore JsonPowerDB course assignment. The source code is available on GitHub for reference and evaluation.
