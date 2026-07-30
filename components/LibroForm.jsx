import React, { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:3000/api/libros'

/**
 * LibroForm
 * Props:
 *  - bookToEdit : objeto libro (modo edición) o null (modo alta)
 *  - onSave     : callback () => void  — notifica al padre que se guardó
 *  - onCancel   : callback () => void  — notifica al padre que se canceló
 */
function LibroForm({ bookToEdit, onSave, onCancel }) {
  // ── Etapa 2: Estado local del formulario ──────────────────────────────────
  const [formData, setFormData] = useState({
    Titulo: '',
    Autor: '',
    AnioPublicacion: '',
  })

  const [errors, setErrors]       = useState({})
  const [isLoading, setIsLoading] = useState(false)

  // ── Etapa 3: Precarga / limpieza según bookToEdit ─────────────────────────
  useEffect(() => {
    if (bookToEdit) {
      // Modo edición → cargar datos del libro seleccionado
      setFormData({
        Titulo:          bookToEdit.Titulo          ?? '',
        Autor:           bookToEdit.Autor           ?? '',
        AnioPublicacion: bookToEdit.AnioPublicacion ?? '',
      })
    } else {
      // Modo alta → limpiar formulario
      setFormData({ Titulo: '', Autor: '', AnioPublicacion: '' })
    }
    setErrors({}) // limpiar errores al cambiar de modo
  }, [bookToEdit])

  // ── Etapa 2: Manejo de cambios en inputs ──────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Limpiar el error del campo que se está editando
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  // Validación básica
  const validateForm = () => {
    const newErrors = {}
    if (!formData.Titulo.trim())
      newErrors.Titulo = 'El título es obligatorio.'
    if (!formData.Autor.trim())
      newErrors.Autor = 'El autor es obligatorio.'
    if (formData.AnioPublicacion) {
      const year = Number(formData.AnioPublicacion)
      if (!Number.isInteger(year) || year < 1 || year > new Date().getFullYear())
        newErrors.AnioPublicacion = 'Ingrese un año válido.'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // ── Etapa 2 + 3: Envío del formulario (POST / PUT) ────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsLoading(true)
    try {
      if (bookToEdit) {
        // ── Etapa 3: Modificación (PUT) ──
        const response = await axios.put(
          `${API_URL}/${bookToEdit.IdLibro}`,
          formData
        )
        console.log('Libro actualizado:', response.data)
        alert('Libro actualizado exitosamente.')
      } else {
        // ── Etapa 2: Alta (POST) ──
        const response = await axios.post(API_URL, formData)
        console.log('Nuevo libro creado:', response.data)
        alert('Libro creado exitosamente.')
      }

      if (onSave) onSave() // notifica al padre → cierra formulario + recarga lista
    } catch (error) {
      console.error('Error al guardar libro:', error)
      const msg =
        error.response?.data?.error || error.message || 'Error desconocido.'
      alert(
        `Error al guardar el libro: ${
          Array.isArray(msg) ? msg.join(', ') : msg
        }`
      )
    } finally {
      setIsLoading(false)
    }
  }

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-primary text-white">
        {/* ── Etapa 3: Título dinámico ── */}
        <h5 className="mb-0">
          {bookToEdit ? 'Modificar Libro' : 'Agregar Nuevo Libro'}
        </h5>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit} noValidate>
          {/* Campo: Título */}
          <div className="mb-3">
            <label htmlFor="Titulo" className="form-label fw-semibold">
              Título <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              id="Titulo"
              name="Titulo"
              className={`form-control ${errors.Titulo ? 'is-invalid' : ''}`}
              placeholder="Ej: Cien años de soledad"
              value={formData.Titulo}
              onChange={handleChange}
              disabled={isLoading}
            />
            {errors.Titulo && (
              <div className="invalid-feedback">{errors.Titulo}</div>
            )}
          </div>

          {/* Campo: Autor */}
          <div className="mb-3">
            <label htmlFor="Autor" className="form-label fw-semibold">
              Autor <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              id="Autor"
              name="Autor"
              className={`form-control ${errors.Autor ? 'is-invalid' : ''}`}
              placeholder="Ej: Gabriel García Márquez"
              value={formData.Autor}
              onChange={handleChange}
              disabled={isLoading}
            />
            {errors.Autor && (
              <div className="invalid-feedback">{errors.Autor}</div>
            )}
          </div>

          {/* Campo: Año Publicación */}
          <div className="mb-4">
            <label htmlFor="AnioPublicacion" className="form-label fw-semibold">
              Año de Publicación
            </label>
            <input
              type="number"
              id="AnioPublicacion"
              name="AnioPublicacion"
              className={`form-control ${errors.AnioPublicacion ? 'is-invalid' : ''}`}
              placeholder="Ej: 1967"
              value={formData.AnioPublicacion}
              onChange={handleChange}
              disabled={isLoading}
            />
            {errors.AnioPublicacion && (
              <div className="invalid-feedback">{errors.AnioPublicacion}</div>
            )}
          </div>

          {/* Botones */}
          <div className="d-flex gap-2">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                  />
                  Guardando...
                </>
              ) : (
                'Guardar'
              )}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
              disabled={isLoading}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LibroForm
