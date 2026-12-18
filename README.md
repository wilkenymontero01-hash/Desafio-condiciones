# 🔀 Desafío Condiciones

Tres ejercicios interactivos sobre condicionales (`if`, `else if`, `else`), operadores lógicos y manipulación del DOM. En cada uno se ve el **código real** que se está ejecutando.

👉 **Ver en vivo:** https://wilkenymontero01-hash.github.io/Desafio-condiciones/

## ✨ Qué incluye

- **Parte 1 · Borde de imagen**: al hacer click se alterna un borde rojo de 2 px.
- **Parte 2 · Contador de stickers**: hasta 10 en total; muestra «Llevas X stickers» o «Llevas demasiados stickers», con medidor visual.
- **Parte 3 · Password**: tres menús del 1 al 9; las combinaciones `911` y `714` son válidas, cualquier otra es incorrecta.
- Pestañas accesibles (teclado y `aria`) con enlaces directos: `#borde`, `#stickers`, `#password`.
- El código que se muestra viene de `Function.prototype.toString()`, así que nunca se desactualiza.

## 🛠️ Tecnologías

HTML5 · CSS3 · JavaScript (módulos ES, DOM, eventos, template strings)

Sin frameworks ni dependencias externas: se abre directamente desde GitHub Pages.

## 📂 Estructura

```text
index.html
index1.html · index2.html · index3.html   # redirigen a cada pestaña
assets/
├── css/style.css
├── img/*.webp
└── js/
    ├── app.js        # interfaz y eventos
    ├── logica.js     # las funciones con las condiciones
    └── resaltar.js   # muestra el código con colores
```

## ▶️ Probarlo en tu computador

Como usa módulos de JavaScript, ábrelo con un servidor local (no con doble click):

```bash
python3 -m http.server 8000
# luego entra a http://localhost:8000
```

## 👩‍💻 Autora

**Wilkeny Montero** · [GitHub](https://github.com/wilkenymontero01-hash) · [LinkedIn](https://www.linkedin.com/in/wilkeny-montero-per%C3%A9z-9281b6388)
