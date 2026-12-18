
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

// Get saved students from Local Storage
let students = JSON.parse(localStorage.getItem("students")) || [];

// Display students
function displayStudents() {

    studentList.innerHTML = "";

    students.forEach((student, index) => {

        const row = document.createElement("tr");

        [student.name, student.email, student.phone,
         student.gender, student.course].forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(index);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        studentList.appendChild(row);

    });

}

// Register student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        gender: document.getElementById("gender").value,
        course: document.getElementById("course").value
    };

    students.push(student);

    // Save data
    localStorage.setItem("students", JSON.stringify(students));

    alert("Student Registered Successfully!");

    studentForm.reset();

    displayStudents();

});

// Delete student
function deleteStudent(index) {

    if (confirm("Are you sure you want to delete this student?")) {

        students.splice(index, 1);

        localStorage.setItem("students", JSON.stringify(students));

        displayStudents();

    }

}

// Display previously saved students
displayStudents();
