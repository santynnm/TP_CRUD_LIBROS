const express = require('express')
const cors    = require('cors')

const sequelize   = require('./config/database')
const librosRouter = require('./routes/libros')
const seedDatabase = require('./seeders/seed')

const app  = express()
const PORT = process.env.PORT || 3000

// ── Middlewares ───────────────────────────────────────────────────────────
app.use(cors())                  // Permite peticiones desde el frontend (localhost:5173)
app.use(express.json())          // Parsear el body de las peticiones como JSON
app.use(express.urlencoded({ extended: true }))

// ── Rutas ─────────────────────────────────────────────────────────────────
app.use('/api/libros', librosRouter)

// Ruta raíz para verificar que el servidor está corriendo
app.get('/', (req, res) => {
  res.json({ message: '✅ API Gestión de Libros funcionando correctamente.' })
})

// ── 404 — Ruta no encontrada ──────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Ruta ${req.originalUrl} no encontrada.` })
})

// ── Inicialización ────────────────────────────────────────────────────────
const iniciarServidor = async () => {
  try {
    // Sincronizar modelos con la base de datos (crea la tabla si no existe)
    await sequelize.sync()
    console.log('✅ Base de datos sincronizada.')

    // Poblar con datos iniciales si la tabla está vacía
    await seedDatabase()

    // Levantar el servidor
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`)
      console.log(`📚 API disponible en http://localhost:${PORT}/api/libros`)
    })
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error)
    process.exit(1)
  }
}

iniciarServidor()
