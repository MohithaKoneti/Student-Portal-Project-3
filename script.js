
// Responsive Navigation

const menuBtn = document.getElementById("menuBtn");

const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function() {

    navbar.classList.toggle("active");

});

// Student Registration Form Validation

let students = [];

const studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const roll = document.getElementById("roll").value.trim();

    const email = document.getElementById("email").value.trim();

    const course = document.getElementById("course").value.trim();

    const message = document.getElementById("formMessage");

    // Check empty fields
    if (name === "" || roll === "" ||
        email === "" || course === "") {

        message.textContent = "Please fill all fields!";
        message.style.color = "red";
        return;
    }

    // Validate student name
    if (!/^[a-zA-Z ]+$/.test(name)) {

        message.textContent = "Enter a valid student name!";
        message.style.color = "red";
        return;
    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        message.textContent = "Enter a valid email!";
        message.style.color = "red";
        return;
    }

    // Check duplicate roll number
    if (students.some(student =>
        student.roll.toLowerCase() === roll.toLowerCase())) {

        message.textContent = "Roll number already exists!";
        message.style.color = "red";
        return;
    }

    // Register student
    students.push({
        name: name,
        roll: roll,
        email: email,
        course: course
    });

    message.textContent = "Student registered successfully!";
    message.style.color = "green";

    studentForm.reset();

});

// GPA Calculator

const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", function() {

    const grades = document.querySelectorAll(".grade");

    let total = 0;
    let valid = true;

    grades.forEach(function(input) {

        const value = input.value.trim();

        if (value === "" ||
            Number(value) < 0 ||
            Number(value) > 10) {

            valid = false;

        } else {

            total += Number(value);

        }

    });

    const result = document.getElementById("gpaResult");

    if (!valid) {

        result.textContent =
            "Please enter valid grade points (0-10)!";

        result.style.color = "red";

        return;
    }

    const gpa = total / grades.length;

    result.textContent =
        "Your GPA is: " + gpa.toFixed(2);

    result.style.color = "green";

});

// Search Student

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", function() {

    const searchValue = document
        .getElementById("searchInput")
        .value.trim().toLowerCase();

    const result = document.getElementById("searchResult");

    if (searchValue === "") {

        result.textContent = "Please enter student name or roll number!";
        return;

    }

    const foundStudent = students.find(function(student) {

        return student.name.toLowerCase() === searchValue ||
               student.roll.toLowerCase() === searchValue;

    });

    if (foundStudent) {

        result.innerHTML = `
            <h3>Student Found!</h3>
            <p>Name: ${foundStudent.name}</p>
            <p>Roll Number: ${foundStudent.roll}</p>
            <p>Email: ${foundStudent.email}</p>
            <p>Course: ${foundStudent.course}</p>
        `;

    } else {

        result.textContent = "Student not found!";

    }

});
// Dynamic Welcome Message
const welcomeHeading = document.querySelector("#home h1");
const currentHour = new Date().getHours();

let greeting;

if (currentHour < 12) {
    greeting = "Good Morning";
} else if (currentHour < 17) {
    greeting = "Good Afternoon";
} else {
    greeting = "Good Evening";
}

welcomeHeading.textContent =
    greeting + "! Welcome to Student Management Portal";