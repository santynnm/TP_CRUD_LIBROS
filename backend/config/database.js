const { Sequelize } = require('sequelize')
const path = require('path')

// Base de datos SQLite — el archivo se crea automáticamente en la carpeta backend
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'database.sqlite'),
  logging: false, // Poner true para ver las queries SQL en consola
})

module.exports = sequelize
