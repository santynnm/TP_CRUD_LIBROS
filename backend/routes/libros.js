const express = require('express')
const { Op } = require('sequelize')
const Libro = require('../models/Libro')

const router = express.Router()

// ── GET /api/libros ────────────────────────────────────────────────────────
// Obtener todos los libros. Si viene ?search=term, filtra por Titulo.
router.get('/', async (req, res) => {
  try {
    const { search } = req.query

    const where = search
      ? { Titulo: { [Op.like]: `%${search}%` } }
      : {}

    const libros = await Libro.findAll({ where, order: [['IdLibro', 'ASC']] })
    res.json(libros)
  } catch (error) {
    console.error('Error al obtener libros:', error)
    res.status(500).json({ error: 'Error interno al obtener los libros.' })
  }
})

// ── GET /api/libros/:id ────────────────────────────────────────────────────
// Obtener un libro específico por su ID.
router.get('/:id', async (req, res) => {
  try {
    const libro = await Libro.findByPk(req.params.id)
    if (!libro) {
      return res.status(404).json({ error: `Libro con ID ${req.params.id} no encontrado.` })
    }
    res.json(libro)
  } catch (error) {
    console.error('Error al obtener libro:', error)
    res.status(500).json({ error: 'Error interno al obtener el libro.' })
  }
})

// ── POST /api/libros ───────────────────────────────────────────────────────
// Crear un nuevo libro.
router.post('/', async (req, res) => {
  try {
    const { Titulo, Autor, AnioPublicacion } = req.body

    if (!Titulo || !Autor) {
      return res.status(400).json({ error: 'Título y Autor son campos obligatorios.' })
    }

    const nuevoLibro = await Libro.create({ Titulo, Autor, AnioPublicacion })
    res.status(201).json(nuevoLibro)
  } catch (error) {
    console.error('Error al crear libro:', error)
    if (error.name === 'SequelizeValidationError') {
      const mensajes = error.errors.map((e) => e.message)
      return res.status(400).json({ error: mensajes })
    }
    res.status(500).json({ error: 'Error interno al crear el libro.' })
  }
})

// ── PUT /api/libros/:id ────────────────────────────────────────────────────
// Actualizar un libro existente por su ID.
router.put('/:id', async (req, res) => {
  try {
    const libro = await Libro.findByPk(req.params.id)
    if (!libro) {
      return res.status(404).json({ error: `Libro con ID ${req.params.id} no encontrado.` })
    }

    const { Titulo, Autor, AnioPublicacion } = req.body

    if (!Titulo || !Autor) {
      return res.status(400).json({ error: 'Título y Autor son campos obligatorios.' })
    }

    await libro.update({ Titulo, Autor, AnioPublicacion })
    res.json(libro)
  } catch (error) {
    console.error('Error al actualizar libro:', error)
    if (error.name === 'SequelizeValidationError') {
      const mensajes = error.errors.map((e) => e.message)
      return res.status(400).json({ error: mensajes })
    }
    res.status(500).json({ error: 'Error interno al actualizar el libro.' })
  }
})

// ── DELETE /api/libros/:id ─────────────────────────────────────────────────
// Eliminar un libro por su ID.
router.delete('/:id', async (req, res) => {
  try {
    const libro = await Libro.findByPk(req.params.id)
    if (!libro) {
      return res.status(404).json({ error: `Libro con ID ${req.params.id} no encontrado.` })
    }

    await libro.destroy()
    res.json({ message: `Libro con ID ${req.params.id} eliminado correctamente.` })
  } catch (error) {
    console.error('Error al eliminar libro:', error)
    res.status(500).json({ error: 'Error interno al eliminar el libro.' })
  }
})

module.exports = router
