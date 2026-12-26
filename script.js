const students = [
  { nom: "Alami", prenom: "Ahmed", email: "ahmed@example.com" },
  { nom: "Bennani", prenom: "Sara", email: "sara@example.com" }
];

function displayStudents() {
  const studentList = document.getElementById("student-list");
  studentList.innerHTML = "";
  students.forEach(student => {
    const row = document.createElement("tr");
    row.innerHTML = `<td>${student.nom}</td><td>${student.prenom}</td>`;
    studentList.appendChild(row);
  });
}

document.getElementById("student-form").addEventListener("submit", function(event) {
  event.preventDefault();
  const nom = document.getElementById("nom").value.trim();
  const prenom = document.getElementById("prenom").value.trim();
  const email = document.getElementById("email").value.trim();
  students.push({ nom, prenom, email });
  displayStudents();
  this.reset();
});

displayStudents();
