
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("searchInput");

let students = [];

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const id = document.getElementById("studentId").value;
    const department = document.getElementById("department").value;

    students.push({ name, id, department });

    displayStudents(students);
    studentForm.reset();
});

function displayStudents(data) {
    studentList.innerHTML = "";

    data.forEach(function(student) {
        studentList.innerHTML += `
            <p>
                Name: ${student.name} |
                ID: ${student.id} |
                Department: ${student.department}
                <button onclick="deleteStudent('${student.id}')">Delete</button>
            </p>
        `;
    });
}

searchInput.addEventListener("input", function() {
    const search = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(function(student) {
        return student.name.toLowerCase().includes(search) ||
               student.id.toLowerCase().includes(search);
    });

    displayStudents(filteredStudents);
});

function deleteStudent(id) {
    students = students.filter(function(student) {
        return student.id !== id;
    });

    displayStudents(students);
}
