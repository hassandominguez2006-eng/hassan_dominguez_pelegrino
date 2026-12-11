// script.js - Diseño Web I
// ---------- PRÁCTICA 1: modo oscuro / claro ----------
const botonTema = document.getElementById("btn-tema");

botonTema.addEventListener("click", () => {
    document.body.classList.toggle("modo-oscuro");
    const oscuro = document.body.classList.contains("modo-oscuro");
    botonTema.textContent = oscuro ? "☀️ Cambiar Tema" : "🌙 Cambiar Tema";
});

