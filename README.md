# Paloma Europea - Sitio Web Oficial

Sitio web estático para **Paloma Europea**, una asociación sin ánimo de lucro dedicada a impulsar la movilidad juvenil y la participación activa de jóvenes en proyectos europeos a través del programa **Erasmus+**.

## 🌍 Descripción

Paloma Europea facilita oportunidades transformadoras para jóvenes de 18 a 30 años, incluyendo:

- **Intercambios Juveniles**: Proyectos de 5-21 días en diferentes países europeos
- **Formaciones**: Cursos especializados para desarrollar competencias específicas
- **Crazy Weekends**: Escapadas cortas para descubrir nuevos destinos europeos
- **Voluntariado Europeo**: Proyectos de voluntariado financiados por Erasmus+

## 🎨 Diseño

El sitio implementa un enfoque de **Optimismo Mediterráneo Orgánico** con:

- **Paleta de colores**: Inspirada en el Mediterráneo al atardecer (azul profundo, terracota cálido, beige arena)
- **Tipografía**: Outfit (display) + Inter (body) para una jerarquía visual clara
- **Elementos visuales**: Divisores SVG ondulados, animaciones fluidas, formas orgánicas
- **Experiencia**: Navegación intuitiva, responsive design, micro-interacciones naturales

## 🛠️ Stack Tecnológico

- **React 19** - Biblioteca UI moderna
- **TypeScript** - Tipado estático para mayor seguridad
- **Vite** - Bundler rápido y optimizado
- **Tailwind CSS 4** - Utilidades CSS para estilos consistentes
- **shadcn/ui** - Componentes accesibles y reutilizables
- **Wouter** - Enrutamiento ligero del lado del cliente
- **Framer Motion** - Animaciones fluidas
- **Lucide React** - Iconografía moderna

## 📋 Requisitos Previos

- **Node.js** 18+ 
- **pnpm** 10.4.1+ (gestor de paquetes recomendado)

## 🚀 Instalación y Desarrollo

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/paloma-europea-web.git
cd paloma-europea-web
```

### 2. Instalar dependencias

```bash
pnpm install
```

### 3. Ejecutar servidor de desarrollo

```bash
pnpm dev
```

El sitio estará disponible en `http://localhost:5173`

### 4. Compilar para producción

```bash
pnpm build
```

Los archivos compilados se generarán en la carpeta `dist/`

### 5. Vista previa de producción

```bash
pnpm preview
```

## 📁 Estructura del Proyecto

```
paloma-europea-web/
├── client/
│   ├── public/              # Archivos estáticos (favicon, etc.)
│   ├── src/
│   │   ├── components/      # Componentes reutilizables
│   │   │   ├── ui/         # Componentes shadcn/ui
│   │   │   ├── Navigation.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── WaveDivider.tsx
│   │   │   └── Map.tsx
│   │   ├── pages/          # Páginas principales
│   │   │   ├── Home.tsx
│   │   │   ├── CrazyWeekends.tsx
│   │   │   ├── Contacto.tsx
│   │   │   └── NotFound.tsx
│   │   ├── contexts/       # React Contexts
│   │   ├── hooks/          # Custom React Hooks
│   │   ├── lib/            # Utilidades
│   │   ├── App.tsx         # Componente raíz
│   │   ├── main.tsx        # Punto de entrada
│   │   └── index.css       # Estilos globales
│   └── index.html          # HTML base
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## 📄 Páginas Disponibles

- **Inicio** (`/`) - Hero section con información principal y valores
- **Crazy Weekends** (`/crazy-weekends`) - Detalles de escapadas europeas
- **Contacto** (`/contacto`) - Formulario de contacto y ubicación
- **404** - Página de error personalizada

## 🎯 Características Principales

### Componentes Reutilizables

- **Navigation**: Barra de navegación responsive con menú móvil
- **Footer**: Pie de página con información de contacto y enlaces
- **WaveDivider**: Divisores SVG ondulados entre secciones
- **Map**: Integración de Google Maps (con proxy de autenticación)
- **Cards**: Componentes de tarjeta para mostrar información

### Funcionalidades

- ✅ Diseño responsive (mobile-first)
- ✅ Animaciones suaves y naturales
- ✅ Navegación intuitiva con Wouter
- ✅ Formularios accesibles con React Hook Form
- ✅ Integración de Google Maps
- ✅ Tema claro optimizado
- ✅ SEO-friendly con metadatos

## 🎨 Personalización

### Modificar Colores

Los colores están definidos en `client/src/index.css` usando variables CSS en formato OKLCH:

```css
:root {
  --primary: oklch(0.45 0.15 264); /* Azul profundo */
  --accent: oklch(0.72 0.15 55);   /* Terracota */
  --secondary: oklch(0.92 0.03 75); /* Beige */
}
```

### Modificar Tipografía

Las fuentes están importadas desde Google Fonts en `client/index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
```

## 📱 Despliegue

### Opción 1: GitHub Pages

1. Compilar el proyecto:
```bash
pnpm build
```

2. Subir la carpeta `dist/` a GitHub Pages

3. Configurar en `Settings > Pages > Deploy from a branch`

### Opción 2: Netlify

1. Conectar el repositorio a Netlify
2. Configurar build command: `pnpm build`
3. Configurar publish directory: `dist`

### Opción 3: Vercel

1. Importar el repositorio en Vercel
2. Vercel detectará automáticamente Vite
3. El despliegue se realizará automáticamente

### Opción 4: Servidor Propio

```bash
# Compilar
pnpm build

# Servir archivos estáticos desde dist/
# Ejemplo con Python:
cd dist && python -m http.server 8000
```

## 🔧 Scripts Disponibles

```bash
pnpm dev          # Iniciar servidor de desarrollo
pnpm build        # Compilar para producción
pnpm preview      # Vista previa de producción local
pnpm check        # Verificar tipos TypeScript
pnpm format       # Formatear código con Prettier
```

## 📝 Notas Importantes

### Imágenes y Medios

Las imágenes utilizadas en el sitio están alojadas en CDN externo. Para agregar nuevas imágenes:

1. Subir la imagen a un servicio CDN (Cloudinary, Imgur, etc.)
2. Actualizar la URL en el componente correspondiente
3. No almacenar imágenes locales en `client/public/` para evitar aumentar el tamaño del bundle

### Formularios

El formulario de contacto utiliza **React Hook Form** con validación de Zod. Para procesarlo:

1. Integrar con un servicio de email (Formspree, EmailJS, etc.)
2. O crear un endpoint backend

### Google Maps

El componente Map utiliza un proxy de autenticación de Manus. Para usar en otro entorno:

1. Obtener una API key de Google Maps
2. Actualizar la configuración en `client/src/components/Map.tsx`

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Contacto

**Paloma Europea**

- 📧 Email: contacto@palomaeuropea.es
- 🌐 Web: https://www.palomaeuropea.es
- 📍 Ubicación: Alicante, España
- 🔗 Redes Sociales: [Instagram](https://instagram.com) | [Facebook](https://facebook.com)

## 🙏 Agradecimientos

- [React](https://react.dev/) - Biblioteca UI
- [Vite](https://vitejs.dev/) - Bundler
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [shadcn/ui](https://ui.shadcn.com/) - Componentes accesibles
- [Wouter](https://github.com/molefrog/wouter) - Enrutamiento
- [Framer Motion](https://www.framer.com/motion/) - Animaciones

---

**Hecho con ❤️ para la movilidad juvenil europea**
