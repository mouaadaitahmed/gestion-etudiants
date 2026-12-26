const students = [
  { nom: "Alami", prenom: "Ahmed" },
  { nom: "Bennani", prenom: "Sara" }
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
displayStudents();
