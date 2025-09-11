const mysql = require('mysql2');
const util = require('util');

const db = mysql.createConnection({
    host: "gondola.proxy.rlwy.net",
    user: "root",
    password: "pUTJuSHniYrRNQUHcdMwCWLjvaeawWhE",
    database: "railway",
    port: 43367
});

db.connect((err) => {
  if (err) {
    console.log('❌ Error connecting to the database:', err);
  } else {
    console.log('✅ Connected to the database');
  }
});

db.query = util.promisify(db.query);

module.exports = db;
module.exports.bcryptSaltRounds = 10; 
module.exports.uploadPath = 'public/uploads';
