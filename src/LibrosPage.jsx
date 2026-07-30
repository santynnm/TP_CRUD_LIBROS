import React, { useState, useEffect } from 'react'
import axios from 'axios'
import LibrosTable from './components/LibrosTable'
import LibroForm  from './components/LibroForm'

const API_URL = 'http://localhost:3000/api/libros'

/**
 * LibrosPage — componente principal.
 * Gestiona el estado global: lista de libros, búsqueda, formulario y edición.
 *
 * Etapa 1 : carga y búsqueda
 * Etapa 2 : alta (formulario POST)
 * Etapa 3 : edición (formulario PUT) y eliminación (DELETE)
 */
function LibrosPage() {
  // ── Etapa 1: Estado para lista y búsqueda ─────────────────────────────────
  const [libros,     setLibros]     = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  // ── Etapa 2 + 3: Estado para formulario y edición ─────────────────────────
  const [showForm,     setShowForm]     = useState(false)
  const [editingBook,  setEditingBook]  = useState(null) // null = alta

  // Estado de carga / error
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)

  // ── Etapa 1: Función reutilizable para obtener libros ─────────────────────
  const fetchLibros = async (term = searchTerm) => {
    setLoading(true)
    setError(null)
    try {
      const url = term
        ? `${API_URL}?search=${encodeURIComponent(term)}`
        : API_URL
      const response = await axios.get(url)
      setLibros(response.data)
    } catch (err) {
      console.error('Error al cargar libros:', err)
      setError('No se pudieron cargar los libros. Verificá que el backend esté corriendo.')
    } finally {
      setLoading(false)
    }
  }

  // ── Etapa 1: useEffect — carga inicial y ante cambios de searchTerm ───────
  useEffect(() => {
    fetchLibros(searchTerm)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm])

  // ── Etapa 2: Manejadores del formulario ───────────────────────────────────
  const handleShowForm = () => {
    setEditingBook(null)   // modo alta
    setShowForm(true)
  }

  const handleSave = async () => {
    setShowForm(false)
    setEditingBook(null)
    await fetchLibros()    // recargar lista con el filtro actual
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingBook(null)
  }

  // ── Etapa 3: Eliminar libro ───────────────────────────────────────────────
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      `¿Estás seguro de que deseas eliminar el libro con ID ${id}?`
    )
    if (!confirmed) return

    try {
      await axios.delete(`${API_URL}/${id}`)
      console.log(`Libro con ID ${id} eliminado.`)
      await fetchLibros()  // recargar lista
    } catch (err) {
      console.error(`Error al eliminar libro con ID ${id}:`, err)
      alert(
        `Error al eliminar el libro: ${
          err.response?.data?.error || err.message
        }`
      )
    }
  }

  // ── Etapa 3: Editar libro ─────────────────────────────────────────────────
  const handleEdit = (book) => {
    setEditingBook(book)   // guarda el libro a editar
    setShowForm(true)      // muestra el formulario precargado
  }

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <>
      {/* Encabezado */}
      <h1 className="text-center mb-4">Gestión de Libros con React</h1>

      {/* ── Etapa 1: Barra de búsqueda ── */}
      {!showForm && (
        <div className="row justify-content-center mb-3">
          <div className="col-md-6 d-flex gap-2">
            <input
              type="text"
              className="form-control"
              placeholder="Buscar por título..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                // Enter ya dispara el useEffect porque cambia searchTerm,
                // pero permitimos limpiar también con Escape
                if (e.key === 'Escape') setSearchTerm('')
              }}
            />
            <button
              className="btn btn-primary"
              onClick={() => fetchLibros(searchTerm)}
            >
              Buscar
            </button>
          </div>
        </div>
      )}

      {/* ── Etapa 2: Botón "Agregar Nuevo Libro" (oculto cuando hay formulario) ── */}
      {!showForm && (
        <div className="row mb-3">
          <div className="col text-center">
            <button className="btn btn-success" onClick={handleShowForm}>
              Agregar Nuevo Libro
            </button>
          </div>
        </div>
      )}

      {/* ── Etapa 2 + 3: Formulario (alta o edición) ── */}
      {showForm && (
        <LibroForm
          bookToEdit={editingBook}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {/* ── Estado de carga ── */}
      {loading && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      )}

      {/* ── Estado de error ── */}
      {error && !loading && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {/* ── Etapa 1 + 3: Tabla (oculta cuando hay formulario) ── */}
      {!showForm && !loading && !error && (
        <LibrosTable
          libros={libros}
          onEdit={handleEdit}
          onDelete={handleDelete}
          searchTerm={searchTerm}
        />
      )}
    </>
  )
}

export default LibrosPage
