'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { FaSignInAlt } from 'react-icons/fa'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  useEffect(() => {
    const user = localStorage.getItem('user')
    if (user) router.replace('/')
  }, [router])

  const handleLogin = async (e: any) => {
    e.preventDefault()
    try {
      const res = await fetch('http://localhost:3000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.message || 'Email o contraseña incorrectos')
      }

      const data = await res.json()
      const { user, token } = data

      const permRes = await fetch(
        `http://localhost:3000/api/permissions?where[user][equals]=${user.id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      )

      const permData = await permRes.json()
      user.permissions = permData.docs[0] || {
        cobranzas: { canRead: false, canCreate: false, canUpdate: false, canDelete: false },
        ventas: { canRead: false, canCreate: false, canUpdate: false, canDelete: false },
        inventory: { canRead: false, canCreate: false, canUpdate: false, canDelete: false },
      }

      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))

      router.push('/')
    } catch (err: any) {
      setError(err.message)
    }
  }

  return (
    <div className="login-page">
      <div className="background" />
      <div className="overlay" />
      <div className="login-card">
        <h1>Iniciar Sesión</h1>
        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label>Contraseña</label>
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">
            <FaSignInAlt className="button-icon" /> Ingresar
          </button>
          {error && <p className="error">{error}</p>}
        </form>
      </div>

      <style jsx>{`
        .login-page {
          position: relative;
          width: 100%;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Inter', sans-serif;
        }

        .background {
          position: absolute;
          inset: 0;
          background-image: url('https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=80');
          background-size: cover;
          background-position: center;
          z-index: 1;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.8);
          z-index: 2;
        }

        .login-card {
          position: relative;
          z-index: 3;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          padding: 3rem 2rem;
          border-radius: 20px;
          width: 100%;
          max-width: 400px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
          color: #fff;
        }

        h1 {
          margin-bottom: 2rem;
          font-size: 2rem;
        }

        form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        label {
          text-align: left;
          font-size: 0.9rem;
          color: #ccc;
          margin-bottom: 0.2rem;
        }

        input {
          padding: 0.8rem 1rem;
          border-radius: 10px;
          border: none;
          outline: none;
          font-size: 1rem;
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
        }

        input::placeholder {
          color: #ddd;
        }

        button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.8rem;
          border: none;
          border-radius: 10px;
          background-color: #1db954;
          color: #fff;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 0.5rem;
        }

        .button-icon {
          font-size: 1.2rem;
          transition: transform 0.3s ease;
        }

        button:hover {
          background-color: #17a44b;
        }

        button:hover .button-icon {
          transform: translateX(3px);
        }

        .error {
          color: #ff6b6b;
          margin-top: 0.5rem;
          font-size: 0.9rem;
        }

        @media (max-width: 480px) {
          .login-card {
            padding: 2rem 1rem;
          }
        }
      `}</style>
    </div>
  )
}
