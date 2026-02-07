# Cat Cloud - Catálogos para Proveedores

Sistema multi-tenant de catálogos digitales para proveedores. Cada tienda tiene su propio subdominio.

## Stack

- **Next.js** (App Router)
- **Supabase** (PostgreSQL + Auth + Storage)
- **TypeScript**
- **Tailwind CSS**
- **TanStack React Query**
- **shadcn/ui** (Radix UI + Tailwind)

## Setup

1. Clona el repositorio
2. Instala dependencias: `npm install`
3. Crea un proyecto en [Supabase](https://supabase.com)
4. Copia `.env.example` a `.env.local` y configura:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Ejecuta las migraciones en Supabase (supabase/migrations/001_initial.sql)
6. `npm run dev`

## Subdominios

- **Dominio raíz** (ej: cat-cloud.vercel.app): Landing con login/registro
- **Subdominio tienda** (ej: mi-tienda.cat-cloud.vercel.app): Catálogo público
- **Admin** (ej: mi-tienda.cat-cloud.vercel.app/admin): Panel del proveedor

## Flujo

1. Usuario se registra
2. Crea tienda con slug único (ej: mi-tienda)
3. Accede a mi-tienda.dominio.com/admin para gestionar productos y secciones
4. Los clientes ven el catálogo en mi-tienda.dominio.com
5. Carrito redirige a WhatsApp con el mensaje de pedido (configurar número en admin/settings)
