// Resaltador de sintaxis mínimo para mostrar el código real de cada función.
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const TOKENS = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|of|in|new|true|false|null|undefined|typeof|switch|case|break|default)\b|\b(\d+(?:\.\d+)?)\b|(=>|===|!==|&&|\|\|)/g;

/** Quita la sangría común de un bloque de código. */
export function sinSangria(texto) {
  const lineas = texto.replace(/\t/g, "  ").split("\n");
  const con = lineas.slice(1).filter((l) => l.trim());
  const min = con.length ? Math.min(...con.map((l) => l.match(/^ */)[0].length)) : 0;
  return [lineas[0], ...lineas.slice(1).map((l) => l.slice(min))].join("\n").trim();
}

export function resaltar(codigo) {
  let out = "", ultimo = 0, m;
  TOKENS.lastIndex = 0;
  while ((m = TOKENS.exec(codigo))) {
    out += esc(codigo.slice(ultimo, m.index));
    const clase = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : m[4] ? "n" : "o";
    out += `<span class="t-${clase}">${esc(m[0])}</span>`;
    ultimo = m.index + m[0].length;
  }
  return out + esc(codigo.slice(ultimo));
}

/** Pinta en un <pre> el código fuente de una o varias funciones. */
export function mostrarCodigo(pre, ...funciones) {
  const texto = funciones.map((f) => {
    let src = f.toString();
    // Las funciones de expresión y las flecha no incluyen el nombre en toString(): se lo agregamos.
    if (!/^(async\s+)?function\s*\*?\s*[\w$]+\s*\(/.test(src)) src = `const ${f.name} = ${src};`;
    return sinSangria(src);
  });
  pre.innerHTML = resaltar(texto.join("\n\n"));
}
