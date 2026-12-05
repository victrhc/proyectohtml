window.addEventListener("DOMContentLoaded", function() {
    const sesionActiva = localStorage.getItem("sesionActiva");
    const rolUsuario = localStorage.getItem("rolUsuario");
    const nombreUsuario = localStorage.getItem("nombreUsuario");

    const textoBienvenida = document.getElementById("textoBienvenida");
    const botonSesion = document.getElementById("botonSesion");

    if (sesionActiva === "true") {
        textoBienvenida.textContent = `Hola, ${nombreUsuario} (${rolUsuario.toUpperCase()})`;
        botonSesion.textContent = "Cerrar Sesión";

        if (rolUsuario === "admin") {
            document.querySelectorAll(".solo-admin").forEach(el => {
                el.classList.remove("oculto");
            });
        }

    } else {
        textoBienvenida.textContent = "Visitante (No ha iniciado sesión)";
        botonSesion.textContent = "Iniciar Sesión";
    }
});

function gestionarSesion() {
    const sesionActiva = localStorage.getItem("sesionActiva");

    if (sesionActiva === "true") {
        localStorage.clear();
        alert("Sesión cerrada con éxito.");
        window.location.reload();
    } else {
        window.location.href = "ingresos.html";
    }
}