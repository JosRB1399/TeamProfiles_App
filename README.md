# TeamProfiles_App — React + Vite (Ejercicio 3.1 Adaptado)

**Autor:** Josue Rubio Bravo
**Descripción:** Aplicación creada para el ejercicio 3.1 que muestra 3 tarjetas de perfil reutilizando un componente `ProfileCard` y usando props, JSX y estilos CSS. Incluye el bonus con componente `Avatar`.

## Archivos principales
- `index.html` — Punto de entrada HTML.
- `package.json` — Dependencias y scripts (vite).
- `src/main.jsx` — Bootstrapping de React.
- `src/App.jsx` — Página principal que renderiza 3 `ProfileCard`.
- `src/styles.css` — Estilos globales.
- `src/components/ProfileCard.jsx` — Componente reutilizable (recibe props).
- `src/components/ProfileCard.css` — Estilos del componente.
- `src/components/Avatar.jsx` — Componente para la imagen (bonus).

## Instalación y ejecución (rápido)
1. Descomprime el proyecto y navega a la carpeta `TeamProfiles_App`.
2. Ejecuta en la terminal:
```bash
npm install
npm run dev
```
3. Abre `http://localhost:5173` (o la URL que muestre Vite).

## Cómo cumple los requisitos del enunciado
- Proyecto inicializado con Vite ✅
- `App.jsx` preparado y renderiza tres instancias de `ProfileCard` ✅
- `ProfileCard` usa props (name, title, imageUrl) para mostrar datos dinámicos ✅
- `ProfileCard.css` importado y aplicado ✅
- Bonus: `Avatar.jsx` extrae la lógica de la imagen ✅

## Notas finales
Este proyecto está listo para entregar y cumple todos los criterios (incluye el bonus). Puede obtener la puntuación completa si se entrega según las indicaciones del profesor.
