// Select form and table body
const form = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTable");

// Select input fields
const nameInput = document.getElementById("name");
const studentIdInput = document.getElementById("studentId");
const emailInput = document.getElementById("email");
const contactInput = document.getElementById("contact");

// Load data from localStorage
let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

/* Render Students */
function renderTable() {
  tableBody.innerHTML = "";

  students.forEach((student, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.id}</td>
      <td>${student.email}</td>
      <td>${student.contact}</td>
      <td>
        <button onclick="editStudent(${index})">Edit</button>
        <button onclick="deleteStudent(${index})">Delete</button>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

/* Validation */
function isValid(name, id, email, contact) {
  return (
    /^[A-Za-z ]+$/.test(name) &&
    /^\d+$/.test(id) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    /^\d{10,}$/.test(contact)
  );
}

/* Add / Update Student */
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const id = studentIdInput.value.trim();
  const email = emailInput.value.trim();
  const contact = contactInput.value.trim();

  if (!isValid(name, id, email, contact)) {
    alert("Invalid input fields!");
    return;
  }

  const student = { name, id, email, contact };

  if (editIndex === null) {
    students.push(student);
  } else {
    students[editIndex] = student;
    editIndex = null;
  }

  localStorage.setItem("students", JSON.stringify(students));
  form.reset();
  renderTable();
});

/* Edit Student */
function editStudent(index) {
  const student = students[index];

  nameInput.value = student.name;
  studentIdInput.value = student.id;
  emailInput.value = student.email;
  contactInput.value = student.contact;

  editIndex = index;
}

/* Delete Student */
function deleteStudent(index) {
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  renderTable();
}

// Initial render
renderTable();
