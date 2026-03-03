const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root', // USER: Replace with your MySQL username
    password: 'vishal', // USER: Replace with your MySQL password
    database: 'balaji_electronics' // USER: Ensure this database exists
});

connection.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err.stack);
        return;
    }
    console.log('Connected to MySQL database');
});

// Create table if it doesn't exist
const createTableQuery = `
CREATE TABLE IF NOT EXISTS inquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  phone VARCHAR(50),
  product VARCHAR(100),
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;

connection.query(createTableQuery, (err, results) => {
    if (err) {
        console.error('Error creating table:', err.message);
    } else {
        console.log('Inquiries table ready');
    }
});

module.exports = connection;
