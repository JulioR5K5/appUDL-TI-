let equipoSeleccionadoId = null;

let videoK2 = document.createElement("video");
let canvasElementK2 = null;
let canvasK2 = null;
let scanningK2 = false;




document.addEventListener("DOMContentLoaded", function () {

    const sidenav = document.querySelectorAll('.sidenav');
    M.Sidenav.init(sidenav);

    const modals = document.querySelectorAll('.modal');
    M.Modal.init(modals, {

        onOpenStart: function(modal){
            if(modal.id === "modalQR"){
                iniciarEscanerQRK2();
            }
        },

        onCloseEnd: function(modal){
            if(modal.id === "modalQR"){
                cerrarCamaraK2();
            }
        }

    });

     cargarEquipos();

    const btnManual = document.getElementById("qr-btn-prestamo");

        if(btnManual){
            btnManual.addEventListener("click", function(){

                const matricula = document
                    .getElementById("qr-input")
                    .value
                    .trim();
                    iniciarFlujoPrestamo(matricula);
                /*procesarMatricula(matricula);*/
            });
        }

const btnRegistrar = document.getElementById("RegistrarActividad");

if (btnRegistrar) {
    btnRegistrar.addEventListener("click", async function () {

        const idEquipo  = document.getElementById("inputIdEquipoReal").value;
        const idAdmin   = document.getElementById("inputIdAdmin").value;
        const matricula = document.getElementById("matriculaModal").textContent.trim();

        if (!idEquipo || !idAdmin || !matricula) {
            Swal.fire("Error","Faltan datos para continuar","error");
            return;
        }

        const confirmar = await Swal.fire({
            title: "Confirmar",
            text: "¿Quieres prestar este equipo?",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Sí",
            cancelButtonText: "Cancelar"
        });

        if (!confirmar.isConfirmed) return;

        try {

            const response = await fetch("prestamos.aspx/PrestamoDeEquipo", {
                method: "POST",
                headers: { "Content-Type": "application/json; charset=utf-8" },
                body: JSON.stringify({
                    idEquipo: idEquipo,
                    matricula: matricula,
                    idAdmin: idAdmin
                })
            });

            const data = await response.json();
            const result = JSON.parse(data.d);

            if (result.error) {
                Swal.fire("Error", result.error, "error");
                return;
            }

            Swal.fire({
                icon: "success",
                title: "Préstamo registrado",
                timer: 1500,
                showConfirmButton: false
            });

            // Cerrar modal naranja
            M.Modal.getInstance(document.getElementById("modalPrestamo")).close();

            // Recargar equipos
            cargarEquipos();

        }
        catch (error) {
            Swal.fire("Error","No se pudo registrar el préstamo","error");
        }

    });
}

const buscador = document.getElementById("searchEquipos");

if(buscador){
    buscador.addEventListener("input", function(){

        const valor = this.value.toLowerCase().trim();

        const equipos = document.querySelectorAll(".ks-equipo-item");

        equipos.forEach(item => {

            const label = item.querySelector(".ks-equipo-label").textContent.toLowerCase();

            if(valor === ""){
                item.style.display = "block";
                return;
            }

            if(label.includes(valor)){
                item.style.display = "block";
            }else{
                item.style.display = "none";
            }

        });

    });
}
   

});


function cargarEquipos() {

    fetch("prestamos.aspx/ObtenerEquipos", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" }
    })
    .then(res => res.json())
    .then(data => {

        const equipos = JSON.parse(data.d);
        const contenedor = document.getElementById("laptopsActivas");

        contenedor.innerHTML = "";

        equipos.forEach(eq => {

            const col = document.createElement("div");
            col.className = "col s6 m3 ks-equipo-item";

            const wrapper = document.createElement("div");
            wrapper.className = "ks-icono-wrapper";
            wrapper.dataset.idEquipo = eq.id_equipo;
            wrapper.dataset.noEquipo = eq.no_equipo;
            wrapper.dataset.etqEquipo = eq.etq_equipo;

            const icono = document.createElement("i");
            icono.className = "material-icons ks-icono-equipo";
            icono.textContent = "laptop_mac";

            const label = document.createElement("div");
            label.className = "ks-equipo-label";
            label.textContent = eq.etq_equipo;

            wrapper.appendChild(icono);
            col.appendChild(wrapper);
            col.appendChild(label);
            contenedor.appendChild(col);

            wrapper.addEventListener("click", function () {

                // Remueve selección previa
                document.querySelectorAll(".equipo-seleccionado")
                    .forEach(e => e.classList.remove("equipo-seleccionado"));

                this.classList.add("equipo-seleccionado");

                // Guardar ID seleccionado global
                equipoSeleccionadoId = this.dataset.idEquipo;

                // Abrir modal
                const modal = M.Modal.getInstance(document.getElementById("modalQR"));
                modal.open();

            });
        });

    })
    .catch(err => {
        console.error("Error cargarEquipos:", err);
    });
}


function iniciarEscanerQRK2() {

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        Swal.fire("Error","La cámara requiere HTTPS","error");
        return;
    }

    canvasElementK2 = document.getElementById("qr-canvas-k2");
    canvasK2 = canvasElementK2.getContext("2d", { willReadFrequently: true });

    navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
    .then(stream => {

        scanningK2 = true;
        videoK2.setAttribute("playsinline", true);
        videoK2.srcObject = stream;
        videoK2.play();

        requestAnimationFrame(scanK2);

    })
    .catch(err => {
        console.error("Error cámara:", err);
    });
}

function cerrarCamaraK2(){

    if(videoK2 && videoK2.srcObject){
        videoK2.srcObject.getTracks().forEach(t => t.stop());
    }

    scanningK2 = false;
}

/*async function procesarMatricula(matricula){

    if(!/^[0-9]{6}$/.test(matricula)){
        Swal.fire("Error","Matrícula inválida","error");
        return;
    }

    if(!equipoSeleccionadoId){
        Swal.fire("Error","No hay equipo seleccionado","error");
        return;
    }

    try{

        const response = await fetch("prestamos.aspx/ObtenerDatosAlumno", {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({
                matricula: matricula,
                id_equipo: equipoSeleccionadoId
            })
        });

        const data = await response.json();
        const alumno = JSON.parse(data.d);

        // 🔴 BLOQUEADO
        if(alumno.bloqueado){
            Swal.fire(
                "Alumno bloqueado",
                `El alumno ${alumno.nombre} está bloqueado hasta ${alumno.fe_desbloc}`,
                "error"
            );
            return;
        }

        // 🔵 ASIGNADO
        if(alumno.asignado){
            Swal.fire(
                "Alumno asignado",
                `El alumno ${alumno.nombre} está asignado al equipo ${alumno.etq_equipo}`,
                "warning"
            );
            return;
        }

        // ❌ ERROR GENERAL
        if(alumno.error){
            Swal.fire("Error", alumno.error, "error");
            return;
        }

        if(alumno.equipo_ocupado){
            Swal.fire(
                "Equipo asignado",
                `Este equipo ya está asignado a ${alumno.nombre}`,
                "warning"
            );
            return;
        }

        // 🟢 SUCCESS → abrir modal naranja
        llenarModalPrestamo(alumno);

    }
    catch(error){
        console.error("Error:", error);
        Swal.fire("Error","No se pudo procesar la matrícula","error");
    }
}
async function procesarMatricula(matricula){

    if(!/^[0-9]{6}$/.test(matricula)){
        Swal.fire("Error","Matrícula inválida","error");
        return;
    }

    if(!equipoSeleccionadoId){
        Swal.fire("Error","No hay equipo seleccionado","error");
        return;
    }

    try{

        const verificacion = await fetch("prestamos.aspx/VerificarYObtenerAlumno", {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({
                matricula: matricula
            })
        });

        const dataVerificacion = await verificacion.json();
        const resVerificacion = JSON.parse(dataVerificacion.d);

        console.log("CORREO:", resVerificacion.correoReal);
        console.log("MENSAJE:", resVerificacion.mensaje);
        console.log("TOKEN:", resVerificacion.token);
        console.log("ESTADO:", resVerificacion.estado);

        if(resVerificacion.error){
            Swal.fire("Error", resVerificacion.error, "error");
            return;
        }

        const response = await fetch("prestamos.aspx/ObtenerDatosAlumno", {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({
                matricula: matricula,
                id_equipo: equipoSeleccionadoId
            })
        });

        const data = await response.json();
        const alumno = JSON.parse(data.d);

        if(alumno.bloqueado){
            Swal.fire("Alumno bloqueado", `El alumno ${alumno.nombre} está bloqueado hasta ${alumno.fe_desbloc}`, "error");
            return;
        }

        if(alumno.asignado){
            Swal.fire("Alumno asignado", `El alumno ${alumno.nombre} está asignado al equipo ${alumno.etq_equipo}`, "warning");
            return;
        }

        if(alumno.error){
            Swal.fire("Error", alumno.error, "error");
            return;
        }

        if(alumno.equipo_ocupado){
            Swal.fire("Equipo asignado", `Este equipo ya está asignado a ${alumno.nombre}`, "warning");
            return;
        }

        llenarModalPrestamo(alumno);

    }
    catch(error){
        console.error("Error:", error);
        Swal.fire("Error","No se pudo procesar la matrícula","error");
    }
}*/// 1. FUNCIÓN PRINCIPAL (Orquestadora)
async function iniciarFlujoPrestamo(matricula) {
    // Validaciones iniciales globales
    if(!/^[0-9]{6}$/.test(matricula)){
        Swal.fire("Error", "Matrícula inválida", "error");
        return;
    }

    if(!equipoSeleccionadoId){
        Swal.fire("Error", "No hay equipo seleccionado", "error");
        return;
    }

    // PASO 1: Ejecutar la verificación (Detiene el flujo si da error)
    const verificadoOk = await verificarAlumno(matricula);
    if (!verificadoOk) return;

    // PASO 2: Si todo está correcto (es "ok"), pasa a obtener los datos del alumno
    await procesarMatricula(matricula);
}

// 2. PASO 1: VERIFICAR ALUMNO
async function verificarAlumno(matricula) {
    try {
        console.log("%c[1] Iniciando fetch para matrícula:", "color: cyan; font-weight: bold;", matricula);

        const response = await fetch("prestamos.aspx/VerificarYObtenerAlumno", {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({ matricula: matricula })
        });

        console.log("%c[2] Respuesta de red recibida. Status:", "color: yellow;", response.status, response.statusText);

        if (!response.ok) {
            const textoErrorServidor = await response.text();
            console.error("🚨 El servidor respondió con error de red. Contenido crudo:", textoErrorServidor);
            throw new Error(`Server err: ${response.status}. Detalle: ${textoErrorServidor.substring(0, 100)}`);
        }

        const data = await response.json();
        console.log("%c[3] JSON intermedio (.json()) devuelto por ASP.NET:", "color: magenta;", data);

        if (!data || !data.hasOwnProperty('d')) {
            throw new Error("La respuesta no contiene la propiedad '.d' o viene vacía.");
        }

        console.log("%c[4] Contenido crudo dentro de data.d:", "color: orange;", data.d);

        // Parseamos la respuesta interna de nuestro WebMethod
        const resVerificacion = JSON.parse(data.d);
        console.log("%c[5] Objeto final parseado con éxito:", "color: green; font-weight: bold;", resVerificacion);

        // Validación estricta del estado devuelto por el Web Service
        if (resVerificacion && typeof resVerificacion === 'object') {
            if (resVerificacion.estado === "error" || 'error' in resVerificacion) {
                console.warn("⚠️ El backend devolvió un estado de error controlado:", resVerificacion);
                // Dispara el SweetAlert con el mensaje real que trajo el WS de la escuela
                Swal.fire("Error", resVerificacion.error || "Usuario no registrado o dado de baja", "error");
                return false;
            }
        }

        console.log("%c[6] ¡Verificación exitosa! Pasando al siguiente paso.", "color: lime; font-weight: bold;");
        return true; 
    } 
    catch (error) {
        console.error("%c🚨 ERROR CAPTURADO EN EL CATCH:", "color: red; font-weight: bold;", error);
        Swal.fire("Error", `No se pudo verificar la matrícula: ${error.message}`, "error");
        return false;
    }
}

// 3. PASO 2: PROCESAR MATRÍCULA Y OBTENER DATOS
async function procesarMatricula(matricula) {
    try {
        const response = await fetch("prestamos.aspx/ObtenerDatosAlumno", {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({
                matricula: matricula,
                id_equipo: equipoSeleccionadoId
            })
        });

        if (!response.ok) throw new Error(`Status ${response.status}`);

        const data = await response.json();
        if (!data || !data.d) throw new Error("Respuesta inválida del servidor (.d vacía)");

        const alumno = JSON.parse(data.d);
        console.log("=== DATOS ALUMNO DEBUG ===", alumno);

        // Validaciones de reglas de negocio en la asignación
        if (alumno.error) {
            Swal.fire("Error", alumno.error, "error");
            return;
        }

        if (alumno.bloqueado) {
            Swal.fire("Alumno bloqueado", `El alumno ${alumno.nombre} está bloqueado hasta ${alumno.fe_desbloc}`, "error");
            return;
        }

        if (alumno.asignado) {
            Swal.fire("Alumno asignado", `El alumno ${alumno.nombre} está asignado al equipo ${alumno.etq_equipo}`, "warning");
            return;
        }

        if (alumno.equipo_ocupado) {
            Swal.fire("Equipo asignado", `Este equipo ya está asignado a ${alumno.nombre}`, "warning");
            return;
        }

        // Si pasa todos los filtros de préstamo, abrimos el modal
        llenarModalPrestamo(alumno);
    } 
    catch (error) {
        console.error("Error en procesarMatricula:", error);
        Swal.fire("Error", `No se pudieron obtener los datos del alumno: ${error.message}`, "error");
    }
}

function llenarModalPrestamo(alumno){

    const equipoSeleccionado = document.querySelector(".equipo-seleccionado");
    if(!equipoSeleccionado) return;

    const etqEquipo = equipoSeleccionado.dataset.etqEquipo || "";
    const noEquipo  = equipoSeleccionado.dataset.noEquipo || "";

    document.getElementById("etqEquipoModal").textContent = etqEquipo;
    document.getElementById("matriculaModal").textContent = alumno.matricula || "";
    document.getElementById("nombreModal").textContent = alumno.nombre || "";
    document.getElementById("grupoModal").textContent = alumno.grupo || "";

    const img = document.getElementById("imagenAlumno");
    if(img){
        img.src = alumno.imagen || "assets/img/Leo1.png";
    }

    document.getElementById("inputNoEquipo").value = noEquipo;
    document.getElementById("inputIdEquipoReal").value = equipoSeleccionadoId;

    const cookies = document.cookie.split(';').reduce((acc, c) => {
        const [k, v] = c.trim().split('=');
        acc[k] = decodeURIComponent(v || "");
        return acc;
    }, {});

    const inputAdmin = document.getElementById("inputIdAdmin");
    if(inputAdmin){
        inputAdmin.value = cookies["KeyIduser"] || "";
    }

    const modalQR = M.Modal.getInstance(document.getElementById("modalQR"));
    if(modalQR) modalQR.close();

    const modalPrestamo = M.Modal.getInstance(document.getElementById("modalPrestamo"));
    if(modalPrestamo) modalPrestamo.open();
}