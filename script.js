const nameInput = document.getElementById("studentName");
const gradeInput = document.getElementById("studentGrade");
const addButton = document.getElementById("addButton");
const studentList = document.getElementById("studentList");
const averageGradeDisplay = document.getElementById("averageGrade");
// alert("hello")

// Store students
let students = [];


// Add Student
addButton.addEventListener("click", () => {

  // Get input values
  const name = nameInput.value.trim();
  const grade = parseFloat(gradeInput.value);


  // Validate name
  if (name === "") {
    alert("Name cannot be empty, please enter a valid name.");
    return;
  }


  // Validate grade
  if (isNaN(grade) || grade < 0 || grade > 100) {
    alert(
      "Grade must be a number between 0 and 100."
    );
    return;
  }


  // Create student object
  const student = {
    id: Date.now(),
    name: name,
    grade: grade,
  };


  // Add to array
  students.push(student);


  // Update UI
  displayStudents();
  updateAverageGrade();


  // Clear inputs
  nameInput.value = "";
  gradeInput.value = "";
});




// Display Students
function displayStudents() {

  // Clear old rows
  studentList.innerHTML = "";


  // Loop through students
  students.forEach(function (student) {

    const row = `
      <tr>
        <td>${student.name}</td>

        <td>${student.grade}</td>

        <td>
          <button onclick="deleteStudent(${student.id})">
            Delete
          </button>
        </td>
      </tr>
    `;


    // Add row to table
    studentList.innerHTML += row;
  });
}





// Update Average Grade
function updateAverageGrade() {

  // Prevent division by zero
  if (students.length === 0) {
    averageGradeDisplay.textContent = "0";
    return;
  }


  let total = 0;


  // Add all grades
  students.forEach(function (student) {
    total += student.grade;
  });


  // Calculate average
  const average = total / students.length;


  // Display average
  averageGradeDisplay.textContent =
    average.toFixed(2);
}





// Delete Student
function deleteStudent(id) {

  students = students.filter(function (student) {
    return student.id !== id;
  });


  // Refresh UI
  displayStudents();
  updateAverageGrade();
}