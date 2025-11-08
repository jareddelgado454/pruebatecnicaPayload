import type { CollectionConfig } from 'payload'

export const InventoryItems: CollectionConfig = {
  slug: 'inventory-items',
  admin: { useAsTitle: 'name' },
  access: {
    read: async ({ req }) => {
      if (!req.user) return false
      if (req.user.role === 'admin') return true

      const result = await req.payload.find({
        collection: 'permissions',
        where: { user: { equals: req.user.id } },
        limit: 1,
      })
      const perm = result?.docs?.[0]
      return !!perm?.inventario?.canRead
    },
    create: async ({ req }) => {
      if (!req.user) return false
      if (req.user.role === 'admin') return true

      const result = await req.payload.find({
        collection: 'permissions',
        where: { user: { equals: req.user.id } },
        limit: 1,
      })
      const perm = result?.docs?.[0]
      return !!perm?.inventario?.canCreate
    },
    update: async ({ req }) => {
      if (!req.user) return false
      if (req.user.role === 'admin') return true

      const result = await req.payload.find({
        collection: 'permissions',
        where: { user: { equals: req.user.id } },
        limit: 1,
      })
      const perm = result?.docs?.[0]
      return !!perm?.inventario?.canUpdate
    },
    delete: async ({ req }) => {
      if (!req.user) return false
      if (req.user.role === 'admin') return true

      const result = await req.payload.find({
        collection: 'permissions',
        where: { user: { equals: req.user.id } },
        limit: 1,
      })
      const perm = result?.docs?.[0]
      return !!perm?.inventario?.canDelete
    },
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'sku', type: 'text', required: true, unique: true },
    { name: 'price', type: 'number', required: true },
    { name: 'stock', type: 'number', required: true },
    {
      name: 'images',
      type: 'array',
      fields: [{ name: 'image', type: 'upload', relationTo: 'media' }],
    },
    { name: 'description', type: 'textarea' },
  ],
}
