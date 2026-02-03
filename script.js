const form = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTable");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

/* Render Students */
function renderTable() {
  tableBody.innerHTML = "";
  students.forEach((student, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${student.name}</td>
        <td>${student.id}</td>
        <td>${student.email}</td>
        <td>${student.contact}</td>
        <td>
          <button onclick="editStudent(${index})">Edit</button>
          <button onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>
    `;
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

  const name = name.value.trim();
  const id = studentId.value.trim();
  const email = email.value.trim();
  const contact = contact.value.trim();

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

/* Edit */
function editStudent(index) {
  const s = students[index];
  name.value = s.name;
  studentId.value = s.id;
  email.value = s.email;
  contact.value = s.contact;
  editIndex = index;
}

/* Delete */
function deleteStudent(index) {
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  renderTable();
}

renderTable();
