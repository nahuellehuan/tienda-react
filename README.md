# TecnoNova

Tienda online de tecnología hecha con React. Proyecto final del cuatrimestre.

- **Sitio publicado:** https://tienda-react-pearl.vercel.app
- **Repositorio:** https://github.com/nahuellehuan/tienda-react

## Funcionalidades

- Catálogo, detalle de producto, búsqueda en tiempo real y paginación
- Carrito con Context API (agregar, cambiar cantidad, eliminar, vaciar) que se conserva al recargar
- Registro e inicio de sesión con Firebase Authentication
- Rutas protegidas: `/perfil` y `/admin`
- Alta, edición y baja de productos en Firestore, con validaciones y modal de confirmación
- Spinners, mensajes de error, diseño responsivo y SEO por página

## Tecnologías

React 18, Vite, React Router, Firebase (Authentication y Firestore), React-Bootstrap,
styled-components, React Icons y react-helmet-async.

## Instalación local

Requisitos: [Node.js](https://nodejs.org) (versión LTS) y Git.

```bash
git clone URL_DEL_REPOSITORIO
cd tienda-react
npm install
```

Copiar `.env.example` como `.env.local` y completar con las credenciales de Firebase. Luego:

```bash
npm run dev       # desarrollo en http://localhost:5173
npm run build     # versión de producción en dist/
npm run preview   # probar la versión de producción
```

## Configuración de Firebase

1. Crear un proyecto y registrar una aplicación web.
2. Habilitar Authentication con el proveedor Email/Password.
3. Crear la base de datos Firestore y publicar las reglas de `firestore.rules`.
4. Iniciar sesión en la app, ir a **Gestión** y usar **Importar catálogo a Firebase**.

Mientras la base esté vacía (o sin configurar) se muestran los productos de
`public/data/productos.json`.

## Estructura

```
public/        productos.json, imágenes y redirecciones
src/
  components/  layout, productos, carrito, rutas y ui
  context/     AuthContext, CarritoContext, ProductosContext
  firebase/    configuración
  pages/       una por ruta
  services/    lectura del JSON y operaciones de Firestore
  styles/      estilos globales
  utils/       funciones auxiliares
```

## Rutas

| Ruta | Vista | Acceso |
|---|---|---|
| `/` | Inicio | Público |
| `/productos` | Catálogo | Público |
| `/producto/:id` | Detalle | Público |
| `/carrito` | Carrito | Público |
| `/login`, `/registro` | Autenticación | Público |
| `/perfil` | Perfil | Autenticado |
| `/admin` | Gestión de productos | Autenticado |

## Limitaciones conocidas

Cualquier usuario registrado puede administrar productos (no hay roles).
