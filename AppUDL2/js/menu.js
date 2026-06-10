
$(document).ready(function () {
    $('.sidenav').sidenav();
    cargarDatosSideNav();
});

/* ================= COOKIES ================= */
function getCookie(nombre) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${nombre}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

/* ================= SIDENAV ================= */
function cargarDatosSideNav() {
    let nombre = getCookie("KeyNameUser");
    let correo = getCookie("KeyCorreoUser");

    if (nombre) nombre = decodeURIComponent(nombre);
    if (correo) correo = decodeURIComponent(correo);

    if (nombre) $('#user-name').text(nombre);
    if (correo) $('#user-email').text(correo);
}

/* ================= Agregar Equipo ================= */

function irAgregarEquipo() {
    window.location.href = "agregarEq.aspx";
}


function irAjustesEquipo() {
    window.location.href = "ajustesEq.aspx";
}

function irAnalisis() {
    window.location.href = "analisis.aspx";
}

function irEqEliminado() {
    window.location.href = "EliminarEq.aspx";
}

function irADevoluciones() {
    window.location.href ="devoluciones.aspx"
}

function irAlumnos() {
    window.location.href ="alumnos.aspx"
}
function irPrestamos() {
    window.location.href ="prestamos.aspx"
}
/* ================= LOGOUT ================= */
function cerrarSesion() {
    document.cookie = "KeyNameUser=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "KeyCorreoUser=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "KeyIduser=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.href = "index.aspx";
}

