'use client'

import { useEffect, useState } from 'react'
import { ProtectedRoute } from '../components/ProtectedRoute'

type Item = {
  id: string
  name: string
  sku: string
  price: number
  stock: number
  description?: string
  images?: { image: any }[]
}

export default function InventarioPage() {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editItem, setEditItem] = useState<Item | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    price: 0,
    stock: 0,
    description: '',
    image: null as File | null,
  })

  let token = ''
  let user: any = null
  if (typeof window !== 'undefined') {
    token = localStorage.getItem('token') || ''
    user = JSON.parse(localStorage.getItem('user') || '{}')
    if (!user || !user.permissions?.inventario) {
      window.location.href = '/unauthorized'
    }
  }

  const fetchItems = async () => {
    setLoading(true)
    try {
      const res = await fetch('http://localhost:3000/api/inventory-items?limit=100', {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (!res.ok) throw new Error('No autorizado o error al cargar inventario')
      const data = await res.json()
      console.log(data)
      setItems(data.docs)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchItems()
  }, [])

  const handleInputChange = (e: any) => {
    const { name, value, files } = e.target
    if (files) {
      setFormData({ ...formData, [name]: files[0] })
    } else {
      setFormData({ ...formData, [name]: value })
    }
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    try {
      let body: any = {
        name: formData.name,
        sku: formData.sku,
        price: formData.price,
        stock: formData.stock,
        description: formData.description,
      }

      if (!editItem && formData.image) {
        const formDataImage = new FormData()
        formDataImage.append('file', formData.image, formData.image.name)
        formDataImage.append('alt', formData.name || 'imagen sin descripción')

        const mediaRes = await fetch('http://localhost:3000/api/media', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: formDataImage,
        })

        if (!mediaRes.ok) throw new Error('Error al subir imagen')
        const mediaData = await mediaRes.json()
        body.images = [{ image: mediaData.doc.id }]
      }

      const method = editItem ? 'PATCH' : 'POST'
      const url = editItem
        ? `http://localhost:3000/api/inventory-items/${editItem.id}`
        : 'http://localhost:3000/api/inventory-items'

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      })

      if (!res.ok) throw new Error('Error al guardar ítem')

      setFormData({ name: '', sku: '', price: 0, stock: 0, description: '', image: null })
      setEditItem(null)
      setShowForm(false)

      await fetchItems()

      if (!editItem) {
        setCurrentPage(Math.ceil((items.length + 1) / itemsPerPage))
      }
    } catch (err: any) {
      alert(err.message)
    }
  }

  const handleEdit = (item: Item) => {
    setEditItem(item)
    setFormData({
      name: item.name,
      sku: item.sku,
      price: item.price,
      stock: item.stock,
      description: item.description || '',
      image: null,
    })
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este ítem?')) return
    try {
      const res = await fetch(`http://localhost:3000/api/inventory-items/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      if (!res.ok) throw new Error('No se pudo eliminar')
      setItems(items.filter((i) => i.id !== id))
    } catch (err: any) {
      alert(err.message)
    }
  }

  const totalPages = Math.ceil(items.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedItems = items.slice(startIndex, startIndex + itemsPerPage)

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
  }

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>

  return (
    <ProtectedRoute permission="inventario">
      <div className="inventory-container">
        <h1 className="inventory-title">Inventario</h1>

        {user.permissions.inventario.canCreate && (
          <button
            className="inventory-button-create"
            onClick={() => {
              setEditItem(null)
              setFormData({ name: '', sku: '', price: 0, stock: 0, description: '', image: null })
              setShowForm(true)
            }}
          >
            Crear nuevo ítem
          </button>
        )}

        {showForm && (
          <div className="inventory-modal-overlay" onClick={() => setShowForm(false)}>
            <div className="inventory-modal" onClick={(e) => e.stopPropagation()}>
              <button className="inventory-modal-close" onClick={() => setShowForm(false)}>
                ✕
              </button>

              <h2 style={{ marginBottom: '1rem' }}>
                {editItem ? 'Editar ítem' : 'Crear nuevo ítem'}
              </h2>

              <form className="inventory-form" onSubmit={handleSubmit}>
                <label>
                  Nombre
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Nombre del ítem"
                    required
                  />
                </label>

                <label>
                  SKU
                  <input
                    name="sku"
                    value={formData.sku}
                    onChange={handleInputChange}
                    placeholder="SKU"
                    required
                  />
                </label>

                <label>
                  Precio
                  <input
                    name="price"
                    type="number"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="Precio"
                    required
                  />
                </label>

                <label>
                  Stock
                  <input
                    name="stock"
                    type="number"
                    value={formData.stock}
                    onChange={handleInputChange}
                    placeholder="Stock disponible"
                    required
                  />
                </label>

                <label>
                  Descripción
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Descripción breve"
                  />
                </label>

                {!editItem && (
                  <label>
                    Imagen
                    <input type="file" name="image" onChange={handleInputChange} />
                  </label>
                )}

                <button className="inventory-button-submit" type="submit">
                  {editItem ? 'Actualizar ítem' : 'Crear ítem'}
                </button>
              </form>
            </div>
          </div>
        )}

        <ul className="inventory-list">
          {paginatedItems.map((item) => (
            <li key={item.id} className="inventory-item">
              <div className="inventory-item-info">
                <strong>{item.name}</strong> (SKU: {item.sku}) - ${item.price} - Stock: {item.stock}
                {item.description && <p>{item.description}</p>}
              </div>

              {item.images && item.images[0] && (
                <img
                  src={item.images[0].image.url}
                  alt={item.name}
                  className="inventory-item-image"
                />
              )}

              <div className="inventory-item-actions">
                {user.permissions.inventario.canUpdate && (
                  <button className="inventory-button-edit" onClick={() => handleEdit(item)}>
                    Editar
                  </button>
                )}
                {user.permissions.inventario.canDelete && (
                  <button className="inventory-button-delete" onClick={() => handleDelete(item.id)}>
                    Eliminar
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>

        {totalPages > 1 && (
          <div
            className="pagination"
            style={{ marginTop: '1rem', display: 'flex', gap: '0.25rem', alignItems: 'center' }}
          >
            <button
              disabled={currentPage === 1}
              onClick={() => goToPage(currentPage - 1)}
              style={{
                padding: '0.3rem 0.6rem',
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
              }}
            >
              ◀
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => goToPage(i + 1)}
                style={{
                  padding: '0.3rem 0.6rem',
                  fontWeight: currentPage === i + 1 ? 'bold' : 'normal',
                  backgroundColor: currentPage === i + 1 ? '#0070f3' : '#eee',
                  color: currentPage === i + 1 ? '#fff' : '#000',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                {i + 1}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => goToPage(currentPage + 1)}
              style={{
                padding: '0.3rem 0.6rem',
                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
              }}
            >
              ▶
            </button>
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
}
