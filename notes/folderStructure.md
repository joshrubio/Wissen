Wissen
📦.next // Archivos generados por Next.js en tiempo de construcción
📦convex // Lógica del backend alojado en Convex
┣ 📂_generated // Archivos generados automáticamente por Convex 
┃ ┣ 📜api.d.ts // Tipado de las funciones Convex para TypeScript
┃ ┣ 📜api.js // Acceso a las funciones Convex desde el cliente
┃ ┣ 📜dataModel.d.ts // Definición del modelo de datos derivado del schema
┃ ┣ 📜server.d.ts // Tipado para usar funciones en el servidor
┃ ┗ 📜server.js // Acceso a funciones Convex desde el servidor
┣ 📜auth.config.ts // Configuración de autenticación con Clerk y Convex
┣ 📜courses.ts  // Mutaciones y queries relacionadas con cursos
┣ 📜http.ts // Webhook handlers expuestos como endpoints HTTP
┣ 📜purchases.ts // Lógica de compras y acceso a cursos
┣ 📜schema.ts // Definición de las tablas y su esquema de validación
┣ 📜stripe.ts // Funciones relacionadas con la API de Stripe (ej. creación de sesiones)
┗ 📜users.ts  // Queries y mutaciones relacionadas con usuarios

┣ 📦node_modules // Dependencias instaladas por npm o bun
┣ 📦public // Archivos públicos (imágenes, favicon, etc.)
┣ 📦src // Código fuente de la app
 ┣ 📂app // Estructura de rutas y vistas (Next.js App Router)
 ┃ ┣ 📂courses // Ruta principal para los cursos
 ┃ ┃ ┣ 📂api // API endpoints del lado del servidor
 ┃ ┃ ┃ ┗ 📂webhooks // Ruta para webhooks
 ┃ ┃ ┃ ┃ ┗ 📂stripe // Webhooks relacionados con Stripe
 ┃ ┃ ┃ ┃ ┃ ┗ 📜routes.ts // Handler del webhook de Stripe
 ┃ ┃ ┣ 📂[courseId] // Ruta dinámica para curso individual
 ┃ ┃ ┃ ┣ 📂success // Página mostrada después de una compra exitosa
 ┃ ┃ ┃ ┃ ┗ 📜page.tsx // Vista de "compra completada"
 ┃ ┃ ┃ ┣ 📜CourseDetailPage.tsx // Componente con lógica de curso
 ┃ ┃ ┃ ┗ 📜page.tsx // Página principal del detalle del curso
 ┃ ┃ ┗ 📜page.tsx // Página principal de /courses (listado general)
 ┃ ┣ 📜favicon.ico // Icono de pestaña del navegador
 ┃ ┣ 📜globals.css // Estilos globales de la app
 ┃ ┣ 📜layout.tsx // Layout compartido entre todas las páginas
 ┃ ┗ 📜page.tsx // Página de inicio (ruta raíz)
 
 ┣ 📂components // Componentes reutilizables
 ┃ ┣ 📂providers // Proveedores de contexto
 ┃ ┃ ┗ 📜ConvexClientProvider.tsx // Proveedor de Convex para el cliente
 ┃ ┣ 📂ui // Componentes UI reutilizables (generado por shadcn)
 ┃ ┃ ┣ 📜badge.tsx // Componente de insignia decorativa
 ┃ ┃ ┣ 📜button.tsx // Componente de botón estilizado
 ┃ ┃ ┣ 📜card.tsx // Componente de tarjeta visual
 ┃ ┃ ┣ 📜PurchaseButton.tsx // Botón para realizar la compra de un curso
 ┃ ┃ ┣ 📜skeleton.tsx // Skeleton loaders (pantalla de carga)
 ┃ ┃ ┗ 📜sonner.tsx // Utilidad para notificaciones tipo toast
 ┃ ┗ 📜Navbar.tsx // Barra de navegación superior

 ┣ 📂lib // Funciones auxiliares o utilitarias
 ┃ ┣ 📜stripe.ts // Configuración y helpers para Stripe
 ┃ ┗ 📜utils.ts // Funciones utilitarias generales

 ┗ 📜middleware.ts // Middleware para proteger rutas (ej. autenticación)

┣ 📜.env.local // Variables de entorno locales (API keys, secrets)
┣ 📜.gitignore // Archivos/directorios ignorados por Git
┣ 📜bun.lock // Archivo de bloqueo de dependencias de Bun
┣ 📜components.json // Configuración de componentes UI
┣ 📜courseData.json // Archivo de cursos para importar en la base de datos
┣ 📜eslint.config.mjs // Configuración de reglas ESLint para linting
┣ 📜next-env.d.ts // Tipos generados por Next.js para el entorno
┣ 📜next.config.ts // Configuración principal de Next.js
┣ 📜package-lock.json // Archivo de bloqueo de dependencias (npm)
┣ 📜package.json // Dependencias y scripts del proyecto
┣ 📜postcss.config.mjs // Configuración de PostCSS (procesamiento de CSS)
┣ 📜README.md // Documentación básica del proyecto
┗ 📜tsconfig.json // Configuración de TypeScript
