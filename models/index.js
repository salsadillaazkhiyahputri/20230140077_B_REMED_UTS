const sequelize = require("../config/database");

const Book = require("./Book");
const BorrowLog = require("./BorrowLog");

const db = {};
db.sequelize = sequelize;
db.Book = Book;
db.BorrowLog = BorrowLog;

module.exports = db;
