'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { FaCheck, FaTimes } from 'react-icons/fa'
import { ProtectedRoute } from '../components/ProtectedRoute'

export default function CobranzasPage() {
  const router = useRouter()
  const [permissions, setPermissions] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (!storedUser) {
      router.replace('/unauthorized')
      return
    }

    const parsedUser = JSON.parse(storedUser)
    const cobranzasPerms = parsedUser.permissions?.cobranzas

    if (!cobranzasPerms?.canRead) {
      router.replace('/unauthorized')
      return
    }

    setPermissions(cobranzasPerms)
    setLoading(false)
  }, [router])

  if (loading) return <p>Cargando permisos...</p>

  const permissionItems = [
    { name: 'Crear', allowed: permissions?.canCreate },
    { name: 'Leer', allowed: permissions?.canRead },
    { name: 'Actualizar', allowed: permissions?.canUpdate },
    { name: 'Eliminar', allowed: permissions?.canDelete },
  ]

  return (
    <ProtectedRoute permission="cobranzas">
      <div className="cobranzas-page">
        <div className="background" />
        <div className="overlay" />

        <div className="content">
          <h1>💵 Módulo de Cobranzas</h1>
          <p className="subtitle">Tus permisos sobre este módulo de forma rápida y visual</p>

          {permissions ? (
            <div className="permissions-grid">
              {permissionItems.map((perm) => (
                <div key={perm.name} className={`perm-card ${perm.allowed ? 'allowed' : 'denied'}`}>
                  {perm.allowed ? <FaCheck /> : <FaTimes />}
                  <span>{perm.name}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="loading">Cargando permisos...</p>
          )}
        </div>
      </div>

      <style jsx>{`
        .cobranzas-page {
          position: relative;
          width: 100%;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Inter', sans-serif;
          color: #fff;
        }

        .background {
          position: absolute;
          inset: 0;
          background-image: url('https://images.unsplash.com/photo-1581091870622-3f6a5e50a3c0?auto=format&fit=crop&w=1400&q=80');
          background-size: cover;
          background-position: center;
          z-index: 1;
          filter: brightness(0.7);
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.55);
          z-index: 2;
        }

        .content {
          position: relative;
          z-index: 3;
          text-align: center;
          max-width: 900px;
          padding: 3rem 2rem;
        }

        h1 {
          font-size: 3rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .subtitle {
          font-size: 1.2rem;
          color: #ddd;
          margin-bottom: 3rem;
        }

        .permissions-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1.5rem;
        }

        .perm-card {
          flex: 1 1 160px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          transition: all 0.3s ease;
          font-size: 1.2rem;
          font-weight: 600;
          color: #fff;
          border: 2px solid transparent;
        }

        .perm-card.allowed {
          border-color: #4ade80; /* verde */
          box-shadow: 0 4px 15px rgba(74, 222, 128, 0.4);
        }

        .perm-card.denied {
          border-color: #f87171; /* rojo */
          opacity: 0.7;
          box-shadow: 0 4px 15px rgba(248, 113, 113, 0.3);
        }

        .perm-card svg {
          font-size: 2.5rem;
        }

        .perm-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.4);
        }

        .loading {
          color: #ccc;
          font-size: 1rem;
        }

        @media (max-width: 600px) {
          h1 {
            font-size: 2rem;
          }
          .perm-card {
            flex: 1 1 120px;
            padding: 1.5rem;
            font-size: 1rem;
          }
          .perm-card svg {
            font-size: 2rem;
          }
        }
      `}</style>
    </ProtectedRoute>
  )
}
