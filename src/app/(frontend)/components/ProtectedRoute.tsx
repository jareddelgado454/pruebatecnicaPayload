'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

type PermissionKeys = 'inventario' | 'ventas' | 'cobranzas'

export const ProtectedRoute = ({
  children,
  permission,
}: {
  children: React.ReactNode
  permission?: PermissionKeys
}) => {
  const [authorized, setAuthorized] = useState<boolean | null>(null)
  const router = useRouter()

  useEffect(() => {
    const storedUser = localStorage.getItem('user')

    if (!storedUser) {
      setAuthorized(false)
      router.replace('/login')
      return
    }

    const parsedUser = JSON.parse(storedUser)

    if (permission && !parsedUser.permissions?.[permission]?.canRead) {
      setAuthorized(false)
      router.replace('/unauthorized')
      return
    }

    setAuthorized(true)
  }, [permission, router])

  if (authorized === null) return null
  if (!authorized) return null

  return <>{children}</>
}
