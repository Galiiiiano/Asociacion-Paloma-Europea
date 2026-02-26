# Guía de Contribuciones

¡Gracias por tu interés en contribuir a Paloma Europea! Estas directrices te ayudarán a entender cómo participar en el proyecto.

## Código de Conducta

Por favor, sé respetuoso y constructivo en todas las interacciones. Nos comprometemos a mantener un ambiente acogedor para todos.

## Cómo Contribuir

### 1. Reportar Bugs

Si encuentras un bug, por favor abre un issue con:

- Descripción clara del problema
- Pasos para reproducirlo
- Comportamiento esperado vs. actual
- Capturas de pantalla si es relevante
- Tu entorno (navegador, SO, versión de Node.js)

### 2. Sugerir Mejoras

Las sugerencias de mejoras son bienvenidas. Por favor:

- Describe la mejora de forma clara
- Explica por qué sería útil
- Proporciona ejemplos si es posible

### 3. Enviar Pull Requests

#### Preparación

1. Fork el repositorio
2. Clona tu fork localmente:
   ```bash
   git clone https://github.com/tu-usuario/paloma-europea-web.git
   cd paloma-europea-web
   ```

3. Crea una rama para tu feature:
   ```bash
   git checkout -b feature/descripcion-corta
   ```

4. Instala dependencias:
   ```bash
   pnpm install
   ```

#### Desarrollo

1. Realiza tus cambios siguiendo el estilo de código existente
2. Asegúrate de que el código funciona localmente:
   ```bash
   pnpm dev
   ```

3. Verifica tipos TypeScript:
   ```bash
   pnpm check
   ```

4. Formatea tu código:
   ```bash
   pnpm format
   ```

#### Commit

- Usa mensajes de commit claros y descriptivos
- Referencia issues cuando sea relevante: `Fixes #123`
- Ejemplos:
  - `feat: agregar nueva sección en CrazyWeekends`
  - `fix: corregir responsive en navegación móvil`
  - `docs: actualizar instrucciones de instalación`

#### Push y Pull Request

1. Push a tu fork:
   ```bash
   git push origin feature/descripcion-corta
   ```

2. Abre un Pull Request en el repositorio principal con:
   - Descripción clara de los cambios
   - Referencia a issues relacionados
   - Capturas de pantalla si hay cambios visuales

## Estándares de Código

### TypeScript

- Usa tipos explícitos cuando sea posible
- Evita `any` a menos que sea absolutamente necesario
- Mantén la coherencia con el código existente

### React

- Componentes funcionales con hooks
- Props bien tipadas con TypeScript
- Nombres descriptivos para componentes y variables

### Estilos

- Usa Tailwind CSS para estilos
- Mantén consistencia con la paleta de colores existente
- Evita CSS personalizado a menos que sea necesario

### Componentes

- Reutiliza componentes de shadcn/ui
- Crea componentes pequeños y enfocados
- Documenta props complejas

## Estructura de Archivos

Cuando agregues nuevos archivos:

- **Componentes**: `client/src/components/`
- **Páginas**: `client/src/pages/`
- **Hooks**: `client/src/hooks/`
- **Utilidades**: `client/src/lib/`
- **Contextos**: `client/src/contexts/`

## Proceso de Revisión

1. Un mantenedor revisará tu PR
2. Se pueden solicitar cambios
3. Una vez aprobado, se mergeará a `main`
4. Se publicará una nueva versión si es necesario

## Preguntas

Si tienes preguntas:

1. Revisa la documentación existente
2. Busca issues similares
3. Abre una nueva issue con la etiqueta `question`

## Licencia

Al contribuir, aceptas que tus contribuciones se licencien bajo la licencia MIT del proyecto.

---

¡Gracias por contribuir a Paloma Europea! 🕊️
