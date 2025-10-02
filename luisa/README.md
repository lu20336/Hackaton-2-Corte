# Sistema de Gestión de Inventario - Inventario Pro

Una aplicación web completa para la gestión de inventario de productos, desarrollada con React + TypeScript + Vite en el frontend y Node.js + Express en el backend.

## 🚀 Características

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Node.js + Express + TypeScript
- **Estilos**: Bootstrap 5 (CDN)
- **Autenticación**: Sistema de login/registro con tokens dummy
- **Gestión de Productos**: Subida de imágenes con previsualización
- **Manejo de Errores**: Reintentos automáticos y timeouts
- **Rate Limiting**: Protección contra abuso de endpoints
- **Responsive**: Diseño adaptable a dispositivos móviles

## 📁 Estructura del Proyecto

```
├── frontend/
│   ├── src/
│   │   ├── components/     # Componentes reutilizables
│   │   ├── routes/         # Páginas de la aplicación
│   │   ├── services/       # Cliente API
│   │   └── styles/         # Estilos globales
│   ├── package.json
│   └── vite.config.ts
├── backend/
│   ├── src/
│   │   ├── routes/         # Endpoints de la API
│   │   ├── middleware/     # Middleware personalizado
│   │   └── types.ts        # Tipos TypeScript
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

## 🛠️ Instalación y Configuración

### Paso 1: Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd luisa
```

### Paso 2: Instalar dependencias del backend
```bash
cd backend
npm install
```

### Paso 3: Instalar dependencias del frontend
```bash
cd ../frontend
npm install
```

### Paso 4: Iniciar el servidor backend
```bash
cd ../backend
npm run dev
```
El backend estará disponible en: `http://localhost:5000`

### Paso 5: Iniciar el servidor frontend
```bash
cd ../frontend
npm run dev
```
El frontend estará disponible en: `http://localhost:5173`

## 📋 Funcionalidades Implementadas

### 🔐 Autenticación
- **Registro de usuarios**: Validación de email y contraseña
- **Login**: Autenticación con tokens dummy
- **Protección de rutas**: Acceso restringido a usuarios autenticados
- **Logout**: Limpieza de tokens del localStorage

### 📦 Gestión de Productos
- **Listado de productos**: Tabla con información completa del inventario
- **Creación de productos**: Formulario con validaciones
- **Subida de imágenes**: Validación de tipo y tamaño (máx. 10MB)
- **Previsualización**: Muestra la imagen del producto
- **Categorías**: Sistema de categorización con tags

### 🎨 Interfaz de Usuario
- **Navbar responsive**: Navegación con Bootstrap
- **Hero section**: Sección principal con call-to-action
- **Slider/Carousel**: Presentación de servicios
- **Footer**: Información de contacto
- **Formularios**: Validación en tiempo real
- **Mensajes de error**: Alertas y notificaciones

### ⚡ Manejo de Errores y Concurrencia
- **AbortController**: Timeout de 8 segundos en peticiones
- **Reintentos automáticos**: 2 reintentos para errores 5xx
- **Rate limiting**: Protección por IP en endpoints
- **Validación de archivos**: Tipo imagen y tamaño máximo
- **Manejo de errores**: Try/catch con mensajes informativos

## 🔌 Endpoints de la API

### Autenticación
- `POST /auth/register` - Registro de usuario
- `POST /auth/login` - Inicio de sesión

### Productos
- `GET /datasets` - Listar productos del usuario
- `POST /datasets` - Crear nuevo producto con imagen
- `POST /datasets/metadata` - Crear producto solo con metadata

### Utilidades
- `GET /health` - Health check del servidor

## 🧪 Datos de Prueba

Para probar la aplicación, puedes usar estos datos:

**Usuario de prueba:**
- Email: `test@example.com`
- Contraseña: `123456`
- Nombre: `Usuario de Prueba`

## 📱 Páginas de la Aplicación

1. **Home** (`/`) - Página principal con hero y slider
2. **Login** (`/login`) - Formulario de inicio de sesión
3. **Registro** (`/register`) - Formulario de registro
4. **Productos** (`/datasets`) - Lista de productos (requiere autenticación)
5. **Nuevo Producto** (`/datasets/new`) - Formulario de creación (requiere autenticación)

## 🔧 Scripts Disponibles

### Frontend
- `npm run dev` - Servidor de desarrollo
- `npm run build` - Construcción para producción
- `npm run preview` - Vista previa de la construcción

### Backend
- `npm run dev` - Servidor de desarrollo con nodemon
- `npm run build` - Compilación TypeScript
- `npm start` - Servidor de producción

## 🛡️ Seguridad

- **Rate limiting**: Límites por IP en endpoints críticos
- **Validación de archivos**: Solo archivos de imagen permitidos
- **CORS configurado**: Solo permite origen del frontend
- **Validación de entrada**: Sanitización de datos de usuario
- **Manejo de errores**: No exposición de información sensible

## 🎯 Tecnologías Utilizadas

### Frontend
- React 18.2.0
- TypeScript 4.9.3
- Vite 4.1.0
- React Router DOM 6.8.1
- Bootstrap 5.3.0 (CDN)

### Backend
- Node.js
- Express 4.18.2
- TypeScript 5.0.4
- Multer 1.4.5 (manejo de archivos)
- Express Rate Limit 6.7.0
- CORS 2.8.5

## 📝 Notas de Desarrollo

- **Almacenamiento**: Los datos se guardan en memoria (se pierden al reiniciar el servidor)
- **Tokens**: Sistema de tokens dummy para simplicidad
- **Archivos**: Las imágenes se validan pero no se almacenan físicamente
- **Responsive**: Diseño adaptable usando Bootstrap 5
- **ES8**: Uso de async/await, fetch, optional chaining

## 🚀 Despliegue

Para desplegar en producción:

1. **Backend**: `npm run build && npm start`
2. **Frontend**: `npm run build` (genera carpeta `dist`)
3. **Servidor web**: Servir la carpeta `dist` del frontend
4. **Variables de entorno**: Configurar `PORT` y `NODE_ENV`

## 📞 Soporte

Para soporte técnico o reportar bugs, contacta al equipo de desarrollo.

---

**Desarrollado con ❤️ para Inventario Pro**
