// const mysql = require('mysql2');

// const pool = mysql.createPool({
//     host: 'localhost',
//     user: 'root',
//     database: 'node-complete',
//     password: 'mysqlroot8.0'
// });

// module.exports = pool.promise();

const Sequelize = require('sequelize');

const sequelize = new Sequelize('node-complete','root','mysqlroot8.0', {
    dialect: 'mysql',
    host: 'localhost'
});

module.exports = sequelize;
