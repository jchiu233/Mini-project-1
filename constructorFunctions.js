//constructorFunctions.js
//Mini Project 1 (Constructor Functions)
// Same behaviour as plainObjects.js,but using constructors instead of plain object literals.



//Assignment constructor
function Assignment(title, dueDate) {
    this.title = title;
    this.dueDate = dueDate;
}

//Shared method for all Assignment objects
Assignment.prototype.printAssignment = function () {
    console.log('   Title: ' + this.title + ' | Due Date: ' + this.dueDate);
};

//Course constructor
function Course(courseName, instructor, creditHours, assignments) {
    this.courseName = courseName;
    this.instructor = instructor;
    this.creditHours = creditHours;
    this.assignments = assignments; // rray of Assignment objects
}

//Shared method for all Course objects
Course.prototype.courseInfo = function () {
    console.log('Course: ' + this.courseName +
                ' | Instructor: ' + this.instructor +
                ' | Credit Hours: ' + this.creditHours);
    console.log('Assignments >>>');
    for (let a of this.assignments) {
        a.printAssignment();
    }
};


//Creating Objects
//Assignment objects the same data as plainObjects.js
let a1 = new Assignment('Project Proposal', 'Jan 15');
let a2 = new Assignment('Midterm Report', 'Feb 20');
let a3 = new Assignment('Final Report', 'Mar 30');
let a4 = new Assignment('Presentation', 'Apr 10');

//Course objects the same data as plainObjects.js
let c1 = new Course(
    'Software Engineering',
    'Dr. Pepper',
    3,
    [a1, a2]
);

let c2 = new Course(
    'Data Science',
    'Dr. Evil',
    6,
    [a3, a4]
);

//Display info as the same output as plainObjects.js
c1.courseInfo();
c2.courseInfo();
