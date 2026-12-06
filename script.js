window.addEventListener("DOMContentLoaded", function() {

    const sesionActiva = localStorage.getItem("sesionActiva");
    const rolUsuario = localStorage.getItem("rolUsuario");
    const nombreUsuario = localStorage.getItem("nombreUsuario");

    const textoBienvenida = document.getElementById("textoBienvenida");
    const botonSesion = document.getElementById("botonSesion");

    const enlacesAdmin = document.querySelectorAll(".solo-admin");
    const elementosVisitante = document.querySelectorAll(".solo-visitante");

    if (sesionActiva === "true") {

        textoBienvenida.textContent = `Hola, ${nombreUsuario} (${rolUsuario.toUpperCase()})`;
        botonSesion.textContent = "Cerrar Sesión";

        if (rolUsuario && rolUsuario.trim().toLowerCase() === "admin") {

            // Mostrar opciones administrativas
            enlacesAdmin.forEach(function(enlace) {
                enlace.classList.remove("oculto");
            });

            // Ocultar información para visitantes
            elementosVisitante.forEach(function(elemento) {
                elemento.classList.add("oculto");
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

        localStorage.removeItem("sesionActiva");
        localStorage.removeItem("rolUsuario");
        localStorage.removeItem("nombreUsuario");

        alert("Sesión cerrada con éxito.");
        window.location.reload();

    } else {

        window.location.href = "ingresos.html";

    }

}
