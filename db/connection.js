const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',          // your MySQL username
    password: 'yourpassword',          // your MySQL password
    database: 'food_system'
});

db.connect(err => {
    if (err) throw err;
    console.log('✅ MySQL Connected Successfully');
});

module.exports = db;
