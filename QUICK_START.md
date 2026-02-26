# Inicio Rápido - Paloma Europea Web

## Instalación Local (5 minutos)

### 1. Requisitos
- Node.js 18+
- pnpm (o npm/yarn)

### 2. Instalación

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev
```

Abre http://localhost:5173 en tu navegador.

## Compilación para Producción

```bash
# Compilar
pnpm build

# Vista previa
pnpm preview
```

Los archivos compilados estarán en la carpeta `dist/`

## Despliegue Rápido

### GitHub Pages (Gratis)
1. Crea un repositorio en GitHub
2. Sube el código: `git push`
3. Ve a Settings > Pages
4. Selecciona "GitHub Actions" como source
5. Busca y configura "Vite" workflow

### Netlify (Gratis)
1. Ve a https://app.netlify.com
2. Conecta tu repositorio de GitHub
3. Build command: `pnpm build`
4. Publish directory: `dist`
5. Deploy!

### Vercel (Gratis)
1. Ve a https://vercel.com
2. Importa tu repositorio
3. Vercel detecta Vite automáticamente
4. Deploy!

## Estructura Básica

```
client/src/
├── pages/           # Páginas principales
├── components/      # Componentes reutilizables
├── App.tsx         # Componente raíz
└── index.css       # Estilos globales
```

## Editar Contenido

### Cambiar Texto
Edita los archivos en `client/src/pages/`

### Cambiar Colores
Edita `client/src/index.css` (variables OKLCH)

### Cambiar Fuentes
Edita `client/index.html` (Google Fonts)

## Comandos Útiles

```bash
pnpm dev       # Desarrollo
pnpm build     # Compilar
pnpm preview   # Vista previa
pnpm check     # Verificar tipos
pnpm format    # Formatear código
```

## Soporte

- Documentación completa: Ver `README.md`
- Guía de despliegue: Ver `DEPLOYMENT_GUIDE.md`
- Contribuciones: Ver `CONTRIBUTING.md`

---

Tu sitio está listo! 🚀
