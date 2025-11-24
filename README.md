# 📷 Cámara Viewer iPhone

Aplicación web React para visualizar tu cámara web en pantalla completa con una experiencia inmersiva. Perfecta para usar tu iPhone o cualquier dispositivo con cámara como visor en tiempo real.

## ✨ Características

- 📹 **Visualización en tiempo real**: Muestra el feed de tu cámara web instantáneamente
- ⛶ **Modo pantalla completa**: Experiencia inmersiva sin distracciones
- 🎯 **Controles inteligentes**: Los botones se ocultan automáticamente después de 10 segundos de inactividad
- 📱 **Totalmente responsive**: Funciona perfectamente en móviles, tablets y escritorio
- 🎨 **Interfaz minimalista**: Diseño limpio y moderno
- ⚡ **Rápido y ligero**: Construido con React + TypeScript + Vite

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 18 o superior)
- **npm** o **yarn** (viene incluido con Node.js)
- Un navegador web moderno (Chrome, Firefox, Safari, Edge)
- Una cámara web o dispositivo con cámara (iPhone, iPad, webcam, etc.)

## 🚀 Instalación

### Paso 1: Clonar o descargar el proyecto

Si tienes el proyecto en un repositorio git:

```bash
git clone <url-del-repositorio>
cd camaraviewerIphone
```

O simplemente navega al directorio del proyecto si ya lo tienes localmente.

### Paso 2: Instalar dependencias

Ejecuta el siguiente comando para instalar todas las dependencias necesarias:

```bash
npm install
```

Esto instalará React, TypeScript, Vite y todas las demás dependencias del proyecto.

## 🎬 Cómo Usar

### Iniciar la aplicación en modo desarrollo

Ejecuta el siguiente comando:

```bash
npm run dev
```

Verás un mensaje similar a este:

```
  VITE v6.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Acceder a la aplicación

1. Abre tu navegador web
2. Navega a la URL que aparece en la terminal (normalmente `http://localhost:5173`)
3. La aplicación se cargará automáticamente

### Usar la cámara

1. **Activar la cámara**: Haz clic en el botón **"📷 Activar Cámara"**
2. **Permitir acceso**: Tu navegador te pedirá permiso para acceder a la cámara. Haz clic en **"Permitir"** o **"Allow"**
3. **Pantalla completa**: Una vez que la cámara esté activa, haz clic en **"⛶ Pantalla Completa"** para una experiencia inmersiva
4. **Controles automáticos**: Los botones se ocultarán automáticamente después de 10 segundos sin mover el mouse o tocar la pantalla
5. **Mostrar controles**: Mueve el mouse o toca la pantalla para que los controles reaparezcan

### Salir de pantalla completa

- Presiona la tecla **ESC** en tu teclado, o
- Haz clic en **"⛶ Salir de Pantalla Completa"** cuando los controles estén visibles

### Detener la cámara

Haz clic en **"⏹️ Detener Cámara"** para cerrar el feed de video.

## 🛠️ Comandos Disponibles

```bash
# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar la versión de producción
npm run preview

# Ejecutar linter (verificar código)
npm run lint
```

## 📱 Uso en iPhone/iPad

Esta aplicación funciona perfectamente en dispositivos iOS:

1. **Desde tu computadora**: 
   - Inicia el servidor con `npm run dev`
   - Encuentra la IP de tu computadora (ej: `192.168.1.100`)
   - En tu iPhone, abre Safari y ve a `http://192.168.1.100:5173`

2. **O despliega la app**: 
   - Compila con `npm run build`
   - Despliega en un servicio como Netlify, Vercel, o GitHub Pages
   - Accede desde cualquier dispositivo

## 🔧 Solución de Problemas

### La cámara no se activa

- **Verifica los permisos**: Asegúrate de haber permitido el acceso a la cámara en tu navegador
- **HTTPS requerido**: Algunos navegadores requieren HTTPS para acceder a la cámara. En desarrollo local, `localhost` funciona, pero si estás usando una IP, considera usar HTTPS
- **Otra aplicación usando la cámara**: Cierra otras aplicaciones que puedan estar usando la cámara (Zoom, Teams, etc.)

### Los controles no aparecen

- **Mueve el mouse**: Los controles aparecen cuando detecta movimiento del mouse o toques en la pantalla
- **Espera un momento**: Si acabas de ocultar los controles, espera unos segundos y mueve el mouse

### Error al entrar en pantalla completa

- **Verifica tu navegador**: Asegúrate de usar un navegador moderno que soporte la API de pantalla completa
- **Permisos del navegador**: Algunos navegadores bloquean pantalla completa si no es iniciada por una acción del usuario (como un clic)

### La aplicación no carga

- **Verifica Node.js**: Asegúrate de tener Node.js instalado: `node --version`
- **Reinstala dependencias**: Borra `node_modules` y `package-lock.json`, luego ejecuta `npm install` de nuevo
- **Puerto ocupado**: Si el puerto 5173 está ocupado, Vite usará automáticamente otro puerto

## 🏗️ Tecnologías Utilizadas

- **React 19**: Biblioteca de JavaScript para construir interfaces de usuario
- **TypeScript**: Superset de JavaScript con tipado estático
- **Vite**: Herramienta de construcción rápida para desarrollo frontend
- **CSS3**: Estilos modernos con transiciones y animaciones

## 📝 Estructura del Proyecto

```
camaraviewerIphone/
├── public/          # Archivos estáticos
├── src/
│   ├── App.tsx      # Componente principal de la aplicación
│   ├── App.css      # Estilos del componente principal
│   ├── index.css    # Estilos globales
│   └── main.tsx     # Punto de entrada de la aplicación
├── index.html       # HTML principal
├── package.json     # Dependencias y scripts
└── README.md        # Este archivo
```

## 🤝 Contribuir

Si quieres mejorar esta aplicación:

1. Haz un fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal y comercial.

## 💡 Ideas de Uso

- **Visor de cámara en pantalla completa**: Usa tu iPhone como cámara web para videollamadas
- **Monitoreo en tiempo real**: Visualiza lo que ve tu cámara mientras trabajas
- **Presentaciones**: Muestra tu cámara en pantalla completa durante presentaciones
- **Streaming**: Úsala como base para aplicaciones de streaming

## 🐛 Reportar Problemas

Si encuentras algún problema o tienes sugerencias, por favor:

1. Abre un issue en el repositorio
2. Describe el problema detalladamente
3. Incluye información sobre tu sistema operativo y navegador

---

**¡Disfruta usando Cámara Viewer iPhone! 📷✨**
