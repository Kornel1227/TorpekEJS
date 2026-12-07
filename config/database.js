var mysql = require('mysql');
 
var pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    connectionLimit: 10
});
 
pool.getConnection((err) => {
    if (err) {
        console.log(`Database connection error: ${err.message}`);
    } else {
        console.log(`Connected to MYSQL database.`);
    }
});
 
module.exports = pool;