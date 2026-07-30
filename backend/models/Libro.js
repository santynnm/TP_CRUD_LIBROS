const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const Libro = sequelize.define(
  'Libro',
  {
    IdLibro: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Titulo: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'El título no puede estar vacío.' },
      },
    },
    Autor: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'El autor no puede estar vacío.' },
      },
    },
    AnioPublicacion: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    tableName: 'Libros',
    timestamps: false, // No creamos columnas createdAt / updatedAt
  }
)

module.exports = Libro
