/* =====================================================
   NAV KERONE SYSTEMS
   Firma: Nav_keroneSystems
   Utilidad: Leer cookies
===================================================== */

function ksGetCookie(nombre) {
    const valor = `; ${document.cookie}`;
    const partes = valor.split(`; ${nombre}=`);
    if (partes.length === 2) {
        return partes.pop().split(';').shift();
    }
    return null;
}

/* =====================================================
   NAV KERONE SYSTEMS
   Carga de datos desde cookies
===================================================== */

function ksCargarUsuarioNav() {

    const nombre  = ksGetCookie('KeyNameUser');
    const correo  = ksGetCookie('KeyCorreoUser');
    const imagen  = ksGetCookie('KeyImgUser');
    const idUser  = ksGetCookie('KeyIduser');

    // Seguridad básica (por si alguien rompe algo)
    if (!nombre || !correo || !imagen || !idUser) {
        console.warn('Nav_keroneSystems: cookies incompletas');
        return;
    }

    // Nombre
    const elNombre = document.getElementById('ks-user-name');
    if (elNombre) elNombre.textContent = decodeURIComponent(nombre);

    // Correo
    const elCorreo = document.getElementById('ks-user-email');
    if (elCorreo) elCorreo.textContent = decodeURIComponent(correo);

// Imagen
    const elImagen = document.getElementById('ks-user-image');
    if (elImagen) {
    const imgFinal = ksNormalizarImagenUsuario(decodeURIComponent(imagen));
    elImagen.src = imgFinal;

    // Seguridad extra por si la imagen falla
    elImagen.onerror = function () {
        this.src = 'assets/img/Leo1.png';
    };
}


    // Id oculto (por si luego lo usas)
    const elId = document.getElementById('ks-id-admin');
    if (elId) elId.value = decodeURIComponent(idUser);
}





/* =====================================================
   KERONE SYSTEMS
   Firma: Nav_keroneSystems
===================================================== */

document.addEventListener('DOMContentLoaded', function () {

    // Inicializa sidenav
    const sidenavs = document.querySelectorAll('.ks-sidenav');
    M.Sidenav.init(sidenavs, {
        edge: 'left',
        draggable: true
    });

    ksCargarUsuarioNav();
    ksNormalizarImagenUsuario(url) 
});


/* =====================================================
   NAV KERONE SYSTEMS
   Utilidad: Normalizar imagen de usuario (Google)
===================================================== */

function ksNormalizarImagenUsuario(url) {

    // Fallback absoluto
    if (!url || url.trim() === '') {
        return 'assets/img/Leo1.png';
    }

    // Imagen de Google
    if (url.includes('googleusercontent.com')) {
        // Fuerza tamaño mayor y recorte circular
        return url.replace(/=s\d+-c/, '=s200-c');
    }

    // Cualquier otra imagen (se respeta)
    return url;
}




/* ================= LOGOUT ================= */
function cerrarSesion() {
    document.cookie = "KeyNameUser=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "KeyCorreoUser=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "KeyIduser=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.href = "index.aspx";
}
