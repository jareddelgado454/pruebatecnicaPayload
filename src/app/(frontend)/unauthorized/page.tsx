'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Unauthorized() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  if (loading) return <p>Cargando...</p>

  return (
    <div className="unauthorized-page">
      <div className="background" />
      <div className="overlay" />

      <div className="content">
        <h1>Acceso denegado</h1>
        <p>No tienes permisos para acceder a esta sección.</p>

        {!user && (
          <button className="login-button" onClick={() => router.push('/login')}>
            Ir a Login
          </button>
        )}
      </div>

      <style jsx>{`
        .unauthorized-page {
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
          background-image: url('https://images.unsplash.com/photo-1605902711622-cfb43c4431d9?auto=format&fit=crop&w=1400&q=80');
          background-size: cover;
          background-position: center;
          z-index: 1;
          filter: brightness(0.6);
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
          max-width: 600px;
          padding: 3rem 2rem;
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.05);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
        }

        h1 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        p {
          font-size: 1.2rem;
          margin-bottom: 2rem;
          color: #ddd;
        }

        .login-button {
          padding: 0.75rem 2rem;
          background-color: #4ade80;
          color: #000;
          font-weight: 600;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .login-button:hover {
          background-color: #22c55e;
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(34, 197, 94, 0.4);
        }

        @media (max-width: 600px) {
          h1 {
            font-size: 2rem;
          }
          p {
            font-size: 1rem;
          }
          .login-button {
            padding: 0.5rem 1.5rem;
          }
        }
      `}</style>
    </div>
  )
}
