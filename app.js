const express = require('express');

const app = express();

const PORT = 8080;

// Home API
app.get('/', (req, res) => {

    res.send('Welcome to my Node.js Backend');

});

// Employee data
const employees = [
    {
        id: 1,
        name: 'Sameer',
        department: 'IT',
        salary: 50000
    },
    {
        id: 2,
        name: 'Rahul',
        department: 'HR',
        salary: 40000
    },
    {
        id: 3,
        name: 'Amit',
        department: 'HR',
        salary: 45000
    }
];

const students = [

    {
        "id": 1,
        "name": "Ravi",
        "course": "Node.js"
    },
    {
        "id": 2,
        "name": "Priya",
        "course": "Angular"
    }
]



// Employees GET API
app.get('/employees', (req, res) => {
    const department = req.query.department;
    if (department) {
        const filteredEmployees = employees.filter(
            emp => emp.department === department
        );
        return res.json(filteredEmployees);
    }
    res.json(employees);
});

// Students GET API
app.get('/students', (req, res) => {

    const course = req.query.course;

    if (course) {
        const filteredStudents = students.filter(
            stu => stu.course === course
        );

        return res.json(filteredStudents);
    }

    res.json(students);
});

// Start server
app.listen(PORT, '0.0.0.0', () => {

    console.log(`Server running on port ${PORT}`);

});