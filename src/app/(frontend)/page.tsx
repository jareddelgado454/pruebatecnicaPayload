'use client'

import { ProtectedRoute } from './components/ProtectedRoute'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) setUser(JSON.parse(storedUser))
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/login')
  }

  const modules = [
    { name: 'Ventas', path: '/ventas', key: 'ventas', icon: '💰' },
    { name: 'Cobranzas', path: '/cobranzas', key: 'cobranzas', icon: '📋' },
    { name: 'Inventario', path: '/inventario', key: 'inventario', icon: '📦' },
  ]

  return (
    <ProtectedRoute>
      <div className="dashboard-container">
        <div className="dashboard-overlay" />
        <div className="dashboard-content">
          <button className="logout-button" onClick={handleLogout}>
            Cerrar sesión
          </button>

          <h1 className="dashboard-title">
            Bienvenido{user?.fullName ? `, ${user.fullName}` : ''} 👋
          </h1>
          <p className="dashboard-subtitle">Selecciona una sección para comenzar</p>

          <div className="dashboard-grid">
            {modules.map((mod) => {
              const canAccess = user?.permissions?.[mod.key]?.canRead
              return (
                <a
                  key={mod.key}
                  href={canAccess ? mod.path : undefined}
                  className={`dashboard-card ${canAccess ? '' : 'disabled'}`}
                  onClick={(e) => {
                    if (!canAccess) e.preventDefault()
                  }}
                >
                  <div className="dashboard-icon">{mod.icon}</div>
                  <h3>{mod.name}</h3>
                  {!canAccess && <p className="dashboard-locked">Sin permiso</p>}
                </a>
              )
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        .dashboard-container {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Inter', sans-serif;
          color: #fff;
        }

        .dashboard-overlay {
          position: absolute;
          inset: 0;
          background: url('https://images.unsplash.com/photo-1591696205602-4d8ad2b57a41?auto=format&fit=crop&w=1400&q=80');
          background-size: cover;
          background-position: center;
          filter: brightness(0.5);
          z-index: 1;
        }

        .dashboard-content {
          position: relative;
          z-index: 2;
          text-align: center;
          max-width: 1000px;
          width: 90%;
          padding: 3rem 2rem;
        }

        .logout-button {
          position: absolute;
          top: 20px;
          right: 20px;
          background: #ff4d4d;
          color: #fff;
          border: none;
          border-radius: 10px;
          padding: 0.7rem 1.2rem;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          z-index: 3;
        }

        .logout-button:hover {
          background: #e04343;
          transform: translateY(-2px);
        }

        .dashboard-title {
          font-size: 3rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .dashboard-subtitle {
          font-size: 1.2rem;
          color: #ddd;
          margin-bottom: 2.5rem;
        }

        .dashboard-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1.5rem;
        }

        .dashboard-card {
          flex: 1 1 200px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          text-decoration: none;
          color: #fff;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .dashboard-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.4);
        }

        .dashboard-card.disabled {
          opacity: 0.5;
          pointer-events: none;
          border: 2px solid #ff4d4d;
        }

        .dashboard-icon {
          font-size: 3rem;
        }

        .dashboard-locked {
          font-size: 0.9rem;
          margin-top: 0.5rem;
          color: #ff9999;
        }

        @media (max-width: 600px) {
          .dashboard-title {
            font-size: 2rem;
          }
          .dashboard-card {
            flex: 1 1 140px;
            padding: 1.5rem;
            font-size: 1rem;
          }
          .dashboard-icon {
            font-size: 2rem;
          }
        }
      `}</style>
    </ProtectedRoute>
  )
}
