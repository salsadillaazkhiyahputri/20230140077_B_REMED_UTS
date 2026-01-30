const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("library_db", "root", "Azkhiyah903#", {
  host: "localhost",
  port: 3308,
  dialect: "mysql"
});

module.exports = sequelize;
