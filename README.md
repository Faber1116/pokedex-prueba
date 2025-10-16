# pokedex

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

🪝 Manejo de Estado – Pinia

Pinia es la librería oficial de manejo de estado para Vue 3 y ofrece una sintaxis más limpia y moderna que Vuex.

Permite centralizar y sincronizar estados de forma reactiva y predecible, mejorando la organización del código.

Su integración nativa con Composition API facilita el mantenimiento y escalabilidad.

⚡ Empaquetador – Vite

Se utilizó Vite por su velocidad de arranque y recarga instantánea (HMR), mejorando la productividad en desarrollo.

Su configuración mínima y soporte nativo para ES Modules permiten un entorno moderno y eficiente.

Ideal para proyectos SPA y PWA de alto rendimiento.

🧭 Enrutamiento – Vue Router

Permite manejar la navegación entre vistas de manera estructurada y declarativa.

Facilita la creación de rutas dinámicas, protección de rutas privadas y lazy loading para optimizar la carga inicial.

🌐 Consumo de API – Axios

Se usa Axios por su simplicidad para realizar peticiones HTTP y manejar respuestas asincrónicas.

Permite centralizar la configuración de endpoints y control de errores de manera eficiente.

Mejora la legibilidad del código respecto al uso nativo de fetch.

🎨 Estilos – CSS con Variables Personalizadas

Se optó por CSS nativo para mantener la ligereza del proyecto y un mayor control sobre el diseño.

El uso de variables CSS permite mantener una paleta de colores consistente y facilitar cambios globales en el estilo.

El enfoque responsive garantiza una experiencia fluida en distintos dispositivos.

🧪 Buenas Prácticas y Escalabilidad

La arquitectura basada en componentes mejora la organización y reutilización del código.

Se prioriza un código limpio, mantenible y fácil de extender.

La combinación de Vue + Vite + Pinia ofrece un stack moderno, rápido y flexible para aplicaciones de producción.
