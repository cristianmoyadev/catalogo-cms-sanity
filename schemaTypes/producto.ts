// schemaTypes/producto.ts
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'producto',
  title: 'Producto', 
  type: 'document',
  fields: [
    defineField({
      name: 'nombre',
      title: 'Nombre del producto',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'disponible',
      title: '¿Está disponible?',
      type: 'boolean',
      initialValue: true,
      description: 'Apaga este interruptor si el producto está agotado temporalmente.',
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción',
      type: 'text',
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: 'precio',
      title: 'Precio',
      type: 'number',
      validation: (rule) => rule.required().positive(),
    }),
    defineField({
      name: 'imagen',
      title: 'Fotografía',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    
  ],
})