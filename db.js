const mysql = require('mysql2');

// Create a connection to the database
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'shoe_inventory_db'
});

// Open the connection
connection.connect(error => {
  if (error) {
    console.error('❌ Error connecting to the database:', error);
    return;
  }
  console.log('✅ Successfully connected to the MySQL database.');
});

module.exports = connection;