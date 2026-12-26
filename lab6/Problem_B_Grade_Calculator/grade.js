/*
Error identification and corrections:
1. grade.html line 9: use return checkMark() in onsubmit to stop page reload.
2. grade.js line 5: use === instead of assignment = for comparison.
3. grade.js line 9: correct isNan to isNaN.
4. grade.js line 14: use || instead of && for out-of-range marks.
5. grade.js line 28: correct getElementByID to getElementById.
6. grade.js line 30: correct colour to color.
7. grade.html line 17 / grade.js line 34: function name must match showTable.
8. grade.js line 38: loop must start at 0 to include grade A.
9. grade.js line 42: correct innerHtml to innerHTML.
10. grade.html: add a check for an empty mark and a Random Mark button.
*/

// Check the student's name and mark, then calculate the grade
function checkMark() {
    let name = document.forms["gradeForm"]["name"].value;
    let mark = document.forms["gradeForm"]["mark"].value;

    if (name.trim() === "") {
        alert("Name must be filled out.");
        return false;
    }

    if (mark.trim() === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    mark = Number(mark);

    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    let grade;

    if (mark >= 80) {
        grade = "A";
    } else if (mark >= 65) {
        grade = "B";
    } else if (mark >= 50) {
        grade = "C";
    } else {
        grade = "F";
    }

    // Display the grade
    let result = document.getElementById("result");
    result.innerHTML = name + " got grade " + grade;

    // Set the result colour according to the grade
    if (grade === "A" || grade === "B") {
        result.style.color = "green";
    } else if (grade === "C") {
        result.style.color = "orange";
    } else {
        result.style.color = "red";
    }

    // Display the date and time of the grade check
    document.getElementById("dateTime").innerHTML =
        "Checked on: " + new Date();

    return false;
}

// Generate a random whole-number mark from 0 to 100
function randomMark() {
    let random = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = random;
}

// Display all grades and their mark ranges
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table>";
    tableHTML += "<tr><th>Grade</th><th>Mark Range</th></tr>";

    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] +
            "</td><td>" + ranges[i] + "</td></tr>";
    }

    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}
