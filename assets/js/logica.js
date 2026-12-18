// Lógica de los tres ejercicios. Son las mismas funciones que se muestran en pantalla.

// Parte 1 · Al hacer click se alterna un borde rojo de 2px en la imagen.
export function alternarBorde(imagen) {
  if (imagen.classList.contains("con-borde")) {
    imagen.classList.remove("con-borde");
    return false;
  } else {
    imagen.classList.add("con-borde");
    return true;
  }
}

// Parte 2 · Se puede llevar hasta 10 stickers en total.
export function evaluarStickers(cantidades) {
  const total = cantidades.reduce((suma, n) => suma + (Number(n) || 0), 0);
  if (total <= 10) {
    return { total, ok: true, mensaje: `Llevas ${total} ${total === 1 ? "sticker" : "stickers"}` };
  } else {
    return { total, ok: false, mensaje: "Llevas demasiados stickers" };
  }
}

// Parte 3 · Dos combinaciones son válidas (911 y 714).
export function evaluarPassword(password) {
  if (password === "911") {
    return { ok: true, mensaje: "password 1 correcto" };
  } else if (password === "714") {
    return { ok: true, mensaje: "password 2 es correcto" };
  } else {
    return { ok: false, mensaje: "password incorrecto" };
  }
}
