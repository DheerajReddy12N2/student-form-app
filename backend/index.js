const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'dheeraj@123',     // use your password
  database: 'student_db'
});

db.connect(err => {
  if (err) throw err;
  console.log("Connected to MySQL!");
});

// API to add student
app.post('/add-student', (req, res) => {
  const { name, roll_number, age, gender } = req.body;
  const sql = 'INSERT INTO students (name, roll_number, age, gender) VALUES (?, ?, ?, ?)';
  db.query(sql, [name, roll_number, age, gender], (err, result) => {
    if (err) throw err;
    res.send({ message: 'Student added successfully!' });
  });
});

// API to get all students
app.get('/students', (req, res) => {
  const sql = 'SELECT * FROM students';
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.send(results);
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
