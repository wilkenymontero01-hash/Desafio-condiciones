import { alternarBorde, evaluarStickers, evaluarPassword } from "./logica.js";
import { mostrarCodigo } from "./resaltar.js";

const $ = (s) => document.querySelector(s);

/* ---------- Pestañas (con enlace directo: #borde, #stickers, #password) ---------- */
const NOMBRES = ["borde", "stickers", "password"];
function irA(nombre, { enfocar = false } = {}) {
  if (!NOMBRES.includes(nombre)) nombre = "borde";
  for (const n of NOMBRES) {
    const t = $(`#tab-${n}`), p = $(`#p-${n}`), on = n === nombre;
    t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; p.hidden = !on;
    if (on && enfocar) t.focus();
  }
  history.replaceState(null, "", "#" + nombre);
}
document.querySelector(".tabs-in").addEventListener("click", (e) => { const t = e.target.closest("[role=tab]"); if (t) irA(t.id.replace("tab-", "")); });
document.querySelector(".tabs-in").addEventListener("keydown", (e) => {
  const i = NOMBRES.findIndex((n) => $(`#tab-${n}`).getAttribute("aria-selected") === "true");
  if (e.key === "ArrowRight") irA(NOMBRES[(i + 1) % 3], { enfocar: true });
  if (e.key === "ArrowLeft") irA(NOMBRES[(i + 2) % 3], { enfocar: true });
});
addEventListener("hashchange", () => irA(location.hash.slice(1)));

/* ---------- Parte 1 · borde ---------- */
const imagen = $("#imagen-borde");
let clicks = 0;
$("#imgBtn").addEventListener("click", () => {
  const conBorde = alternarBorde(imagen);
  clicks++;
  $("#imgBtn").setAttribute("aria-pressed", conBorde);
  $("#b-estado").textContent = conBorde ? "Borde: rojo 2 px" : "Borde: apagado";
  $("#b-estado").classList.toggle("on", conBorde);
  $("#b-clicks").textContent = `${clicks} ${clicks === 1 ? "click" : "clicks"}`;
});
mostrarCodigo($("#c-borde"), alternarBorde);

/* ---------- Parte 2 · stickers ---------- */
const inputs = [$("#input1"), $("#input2"), $("#input3")];
const resultado = $("#resultado-stickers");
const valores = () => inputs.map((i) => i.value);

function actualizarMedidor() {
  const { total } = evaluarStickers(valores());
  $("#barra").style.width = Math.min(100, (total / 10) * 100) + "%";
  $("#barra").parentElement.classList.toggle("excede", total > 10);
  $("#m-txt").textContent = total > 10 ? `${total} stickers: te pasaste por ${total - 10}` : `${total} de 10 posibles`;
}
document.querySelector(".grid-stickers").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-i]"); if (!b) return;
  const inp = inputs[b.dataset.i];
  inp.value = Math.max(0, Math.min(99, (Number(inp.value) || 0) + Number(b.dataset.d)));
  actualizarMedidor();
});
inputs.forEach((i) => i.addEventListener("input", actualizarMedidor));

$("#btn-verificar").addEventListener("click", () => {
  const r = evaluarStickers(valores());
  resultado.textContent = r.mensaje;
  resultado.classList.toggle("bien", r.ok); resultado.classList.toggle("mal", !r.ok);
  resultado.classList.remove("rebota"); void resultado.offsetWidth; resultado.classList.add("rebota");
});
mostrarCodigo($("#c-stickers"), evaluarStickers);

/* ---------- Parte 3 · password ---------- */
const selects = [$("#select1"), $("#select2"), $("#select3")];
selects.forEach((s) => { for (let n = 1; n <= 9; n++) s.append(new Option(n, n)); });
let intentos = 0;
const msg = $("#mensaje-password"), cand = $("#candado");

$("#btn-ingresar").addEventListener("click", () => {
  const r = evaluarPassword(selects.map((s) => s.value).join(""));
  intentos++;
  $("#intentos").textContent = `Intentos: ${intentos}`;
  msg.textContent = r.mensaje;
  msg.classList.toggle("bien", r.ok); msg.classList.toggle("mal", !r.ok);
  cand.classList.toggle("abierto", r.ok);
  cand.classList.remove("sacude"); void cand.offsetWidth; if (!r.ok) cand.classList.add("sacude");
});
selects.forEach((s) => s.addEventListener("change", () => { cand.classList.remove("abierto"); msg.classList.remove("bien", "mal"); msg.textContent = "Elige una combinación"; }));
mostrarCodigo($("#c-password"), evaluarPassword);

irA(location.hash.slice(1));
