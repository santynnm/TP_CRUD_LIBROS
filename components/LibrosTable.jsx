import React from 'react'

/**
 * LibrosTable
 * Props:
 *  - libros     : array de libros a mostrar
 *  - onEdit     : función (libro) => void   — recibe el objeto libro completo
 *  - onDelete   : función (id)   => void   — recibe solo el IdLibro
 *  - searchTerm : string opcional para personalizar el mensaje de lista vacía
 */
function LibrosTable({ libros, onEdit, onDelete, searchTerm }) {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Autor</th>
            <th>Año Publicación</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {/* ── Etapa 1: Renderizado condicional ── */}
          {libros.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center text-muted py-4">
                {searchTerm
                  ? `No se encontraron libros para "${searchTerm}".`
                  : 'No hay libros registrados.'}
              </td>
            </tr>
          ) : (
            // map con key obligatoria (Etapa 1)
            libros.map((libro) => (
              <tr key={libro.IdLibro}>
                <td>{libro.IdLibro}</td>
                <td>{libro.Titulo}</td>
                <td>{libro.Autor}</td>
                <td>{libro.AnioPublicacion ?? 'N/A'}</td>
                <td>
                  {/* ── Etapa 3: Botones Editar / Eliminar ── */}
                  <button
                    className="btn btn-warning btn-sm me-1"
                    onClick={() => onEdit(libro)}  // pasa el libro completo
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(libro.IdLibro)}  // pasa solo el ID
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default LibrosTable
