# Catálogo dinámico con integración de CMS

Este repositorio contiene un extracto funcional de un proyecto real desarrollado bajo modalidad freelancer. El código expuesto ha sido sanitizado y compartido públicamente con la autorización expresa del cliente, con fines estrictamente educacionales y como demostración técnica para mi portafolio profesional.

El extracto de proyecto consiste en un catálogo de productos autogestionable construido con Next.js, que consume datos en tiempo real desde una API de Sanity CMS. Destaca por su interfaz optimizada con un enfoque principal en dispositivos móviles, asegurando que las tarjetas de productos y la experiencia de usuario sean fluidas en cualquier pantalla. Además, implementa una lógica de conversión directa que enlaza la intención de compra con mensajes predefinidos hacia WhatsApp.


## Tecnologías utilizadas

- Next.js 
- React
- TypeScript
- Sanity CMS
- Tailwind CSS


## Características principales

- **Gestión de contenido en tiempo real:** los administradores pueden agregar, editar o marcar productos como agotados directamente desde el panel de Sanity, reflejándose los cambios instantáneamente en el catálogo visual.
- **Integración con WhatsApp:** los botones de encargo generan enlaces dinámicos con el nombre del producto seleccionado, facilitando el proceso de compra para el usuario final.
- **Estudio CMS integrado:** el panel de administración de Sanity está incrustado directamente en la aplicación de Next.js, eliminando la necesidad de tener repositorios o dominios separados para el gestor de contenido.


## Estructura de archivos destacada

```bash
catalogo-showcase/
│
├── app/
│   ├── page.tsx            # Vista principal del catálogo
│   ├── layout.tsx          # Estructura base y fuentes tipográficas
│   └── studio/[[...tool]]/ # Enrutamiento dinámico para el panel de Sanity
│
├── components/
│   ├── Menu.tsx            # Componente de servidor que realiza la consulta a Sanity
│   └── MenuGallery.tsx     # Componente de cliente que renderiza la cuadrícula de productos
│
├── lib/
│   └── sanity.ts           # Configuración del cliente de conexión a la API
│
└── schemaTypes/            # Definición de la estructura de datos
    ├── index.ts
    └── producto.ts         # Esquema del documento para Sanity

