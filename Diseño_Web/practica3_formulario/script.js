// script.js - Práctica 3: Validación de formulario
const form = document.getElementById("form-contacto");
const error = document.getElementById("mensaje-error");
const exito = document.getElementById("mensaje-exito");

form.addEventListener("submit", (e) => {
    e.preventDefault(); // no enviar

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    error.textContent = "";
    exito.textContent = "";

    if (nombre === "") {
        error.textContent = "Nombre obligatorio.";
        return;
    }
    if (!email.includes("@")) {
        error.textContent = "Correo inválido: debe contener @.";
        return;
    }
    if (mensaje.length < 10) {
        error.textContent = "El mensaje debe tener al menos 10 caracteres.";
        return;
    }

    exito.textContent = "¡Mensaje enviado!";
    form.reset();
});
