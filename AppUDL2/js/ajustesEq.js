// ===============================
// AJUSTES EQUIPOS 
// ===============================

$(document).ready(function () {

    // UI base
    $('.tooltipped').tooltip();
    M.updateTextFields();

    // Inicializar modal
   const modalElem = document.getElementById('kerone-modalAjustes');
    M.Modal.init(modalElem, {
        dismissible: true,   // ← cerrar al click fuera
        opacity: 0.5,
        inDuration: 200,
        outDuration: 150,
        preventScrolling: true
    });

    // Cargar equipos
    cargarIconosEquiposConfiguracion();

    // Filtro
    const inputFiltro = document.getElementById('filtroEquipos');
    if (inputFiltro) {
        inputFiltro.addEventListener('input', function () {
            filtrarEquiposPorEtiqueta(this.value);
        });
    }
});


// ===============================
// CARGAR ICONOS DE EQUIPOS
// ===============================
function cargarIconosEquiposConfiguracion() {

    fetch("ajustesEq.aspx/obtenerEquiposConfiguracion", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({})
    })
    .then(res => res.json())
    .then(data => {

        if (!data || !data.d) return;

        let equipos = JSON.parse(data.d);
        if (!Array.isArray(equipos)) return;

        const contenedor = document.getElementById("contenedorEquipos");
        contenedor.innerHTML = "";

        equipos.forEach(equipo => {

            const col = document.createElement("div");
            col.className = "col s4 m2 equipo-item";
            col.dataset.etqEquipo = (equipo.etq_equipo || "").toLowerCase();

            const wrapper = document.createElement("div");
            wrapper.className = "icono-wrapper";

            const icono = document.createElement("i");
            icono.className = `material-icons large ${colorPorStatus(equipo.id_status)}`;
            icono.textContent = "desktop_mac";
            icono.dataset.idEquipo = equipo.id_equipo;
            icono.style.cursor = "pointer";

            icono.onclick = function () {
                abrirModalConfiguracionEquipo(parseInt(this.dataset.idEquipo));
            };

            const badge = document.createElement("div");
            badge.className = "medallita-equipo";
            badge.textContent = equipo.etq_equipo || "";

            wrapper.appendChild(icono);
            wrapper.appendChild(badge);
            col.appendChild(wrapper);
            contenedor.appendChild(col);
        });
    })
    .catch(err => console.error(err));
}


// ===============================
// FILTRO
// ===============================
function filtrarEquiposPorEtiqueta(filtro) {
    const items = document.querySelectorAll('.equipo-item');
    const f = (filtro || "").toLowerCase();

    items.forEach(el => {
        const etq = el.dataset.etqEquipo || "";
        el.style.display = etq.includes(f) ? "" : "none";
    });
}


// ===============================
// COLOR POR STATUS
// ===============================
function colorPorStatus(id_status) {
    switch (parseInt(id_status)) {
        case 5: return "green-text text-darken-3";
        case 4: return "orange-text text-darken-4";
        case 3: return "red-text";
        case 2: return "black-text";
        case 1: return "grey-text";
        default: return "grey-text";
    }
}


// ===============================
// ABRIR MODAL + DATOS EQUIPO
// ===============================
function abrirModalConfiguracionEquipo(id_equipo) {

    fetch("ajustesEq.aspx/obtenerDatosEquipoCompleto", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ id_equipo })
    })
    .then(res => res.json())
    .then(data => {

        const equipo = JSON.parse(data.d);
        if (equipo.error) {
            Swal.fire('Error', equipo.error, 'error');
            return;
        }

        // Icono
        const icono = document.getElementById("iconoModalEquipo");
        icono.className = `material-icons large ${colorPorStatus(equipo.id_status)}`;
        icono.textContent = "desktop_mac";

        // Inputs
        document.getElementById("noSerieEquipo").value = equipo.no_serie || "";
        document.getElementById("modeloEquipo").value = equipo.modelo || "";
        document.getElementById("etqEquipoEquipo").value = equipo.etq_equipo || "";

        const inputNoEquipo = document.getElementById("noEquipoEquipo");
        inputNoEquipo.value = equipo.no_equipo || "";
        inputNoEquipo.dataset.idEquipo = equipo.id_equipo;

        const statusSelect = document.getElementById("statusEquipo");
        statusSelect.value = equipo.id_status;
        statusSelect.disabled = (parseInt(equipo.id_status) === 4);

        M.updateTextFields();

        // ===============================
        // ACTIVAR CAMBIO DE STATUS
        // ===============================
        let valorAnterior = statusSelect.value;

        statusSelect.onfocus = function () {
            valorAnterior = this.value;
        };

        statusSelect.onchange = function () {

            const idEq = parseInt(inputNoEquipo.dataset.idEquipo);
            if (!idEq) {
                this.value = valorAnterior;
                return;
            }

            Swal.fire({
                title: '¿Cambiar status?',
                text: 'Se actualizará el status del equipo.',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Sí, cambiar',
                cancelButtonText: 'Cancelar'
            }).then((r) => {
                if (r.isConfirmed) {
                    cambiarStatusEquipoAjax();
                } else {
                    this.value = valorAnterior;
                }
            });
        };

        // Abrir modal
        const modal = M.Modal.getInstance(
            document.getElementById("kerone-modalAjustes")
        );
        modal.open();
    })
    .catch(err => {
        console.error(err);
        Swal.fire('Error', 'No se pudo obtener el equipo', 'error');
    });
}


// ===============================
// CAMBIAR STATUS
// ===============================
function cambiarStatusEquipoAjax() {

    const input = document.getElementById("noEquipoEquipo");
    const id_equipo = parseInt(input.dataset.idEquipo);
    const id_status = parseInt(document.getElementById("statusEquipo").value);

    fetch("ajustesEq.aspx/CambiarStatusEquipo", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ id_equipo, id_status })
    })
    .then(res => res.json())
    .then(data => {
        // Convertimos a string y minúsculas para validar de forma segura
        const respuestaRaw = (data.d || "").toString().toLowerCase();
        const esError = respuestaRaw.includes("error");

        // Personalizamos los mensajes aquí, sin usar data.d en el SweetAlert
        const titulo = esError ? 'Error' : 'Éxito';
        const mensajeCuerpo = esError 
            ? 'No se pudo cambiar el status del equipo.' 
            : 'Status cambiado correctamente.';
        const icono = esError ? 'error' : 'success';

        Swal.fire(titulo, mensajeCuerpo, icono);

        if (!esError) {
            cargarIconosEquiposConfiguracion();
        }
    })
    .catch(err => {
        console.error("Error en la petición:", err);
        Swal.fire('Error', 'Hubo un fallo en la conexión con el servidor.', 'error');
    });
}


// ===============================
// GUARDAR CAMBIOS DEL EQUIPO
// ===============================
function actualizarInfoEquipo() {

    const inputNoEquipo = document.getElementById("noEquipoEquipo");
    const id_equipo = parseInt(inputNoEquipo.dataset.idEquipo);

    const no_serie = document.getElementById("noSerieEquipo").value.trim();
    const modelo = document.getElementById("modeloEquipo").value.trim();
    const etq_equipo = document.getElementById("etqEquipoEquipo").value.trim();

    if (!id_equipo) {
        Swal.fire('Error', 'No se pudo identificar el equipo.', 'error');
        return;
    }

    fetch("ajustesEq.aspx/ActualizarInformaciondelEquipo", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
            id_equipo,
            no_serie,
            modelo,
            etq_equipo
        })
    })
    .then(res => res.json())
    .then(data => {

        const msg = data.d || "";

        Swal.fire(
            msg.toLowerCase().includes("error") ? 'Error' : 'Éxito',
            msg,
            msg.toLowerCase().includes("error") ? 'error' : 'success'
        );

        if (!msg.toLowerCase().includes("error")) {
            cargarIconosEquiposConfiguracion();
        }
    })
    .catch(() => {
        Swal.fire('Error', 'No se pudieron guardar los cambios.', 'error');
    });
}


// ===============================
// MOSTRAR HISTORIAL DEL EQUIPO
// ===============================
function mostrarHistorialEquipo() {

    const inputNoEquipo = document.getElementById("noEquipoEquipo");
    const id_equipo = parseInt(inputNoEquipo.dataset.idEquipo);

    if (!id_equipo) {
        Swal.fire('Error', 'No se pudo identificar el equipo.', 'error');
        return;
    }

    // Cambiar vistas
    document.getElementById("vistaInicialEquipo").style.display = "none";
    const vistaHistorial = document.getElementById("vistaHistorialEquipo");
    vistaHistorial.style.display = "block";

    // Cargar historial
    cargarHistorialEquipo(id_equipo);
}


// ===============================
// VOLVER A VISTA INICIAL
// ===============================
function volverVistaInicial() {
    document.getElementById("vistaHistorialEquipo").style.display = "none";
    document.getElementById("vistaInicialEquipo").style.display = "block";
}


// ===============================
// CARGAR HISTORIAL DEL EQUIPO
// ===============================
function cargarHistorialEquipo(id_equipo) {

    fetch("ajustesEq.aspx/ObtenerHistorialEquipo", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ id_equipo })
    })
    .then(res => res.json())
    .then(data => {

        const historial = JSON.parse(data.d);
        const tbody = document.getElementById("tablaHistorialEquipo");
        tbody.innerHTML = "";

        if (!historial || historial.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align:center;">
                        No hay historial para este equipo.
                    </td>
                </tr>`;
            return;
        }

            historial.forEach(registro => {

                // ===== LIMPIAR FECHA (solo DD/MM/AA o YYYY-MM-DD) =====
                const fechaSolo = (registro.fecha || "").split(" ")[0];

                // ===== LIMPIAR HORA (solo HH:MM:SS) =====
                let horaSolo = registro.hora || "";
                if (horaSolo.includes(" ")) {
                    horaSolo = horaSolo.split(" ")[1];
                }
                horaSolo = horaSolo.substring(0, 8);

                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>${registro.responsable || ""}</td>
                    <td>${registro.matricula || ""}</td>
                    <td>${fechaSolo}</td>
                    <td>${horaSolo}</td>
                    <td>${registro.tipo_actividad || ""}</td>
                `;

                tbody.appendChild(tr);
            });

    })
    .catch(() => {
        document.getElementById("tablaHistorialEquipo").innerHTML = `
            <tr>
                <td colspan="5" style="color:red;text-align:center;">
                    Error al cargar historial.
                </td>
            </tr>`;
    });
}


// ===============================
// BUSCAR HISTORIAL POR FECHAS
// ===============================
function buscarHistorialEquipo() {

    const inputNoEquipo = document.getElementById("noEquipoEquipo");
    const id_equipo = parseInt(inputNoEquipo.dataset.idEquipo);

    const fechaInicio = document.getElementById("fechaInicio").value;
    const fechaFin = document.getElementById("fechaFin").value;

    // ===== VALIDACIONES =====
    if (!id_equipo) {
        Swal.fire('Error', 'No se pudo identificar el equipo.', 'error');
        return;
    }

    if (!fechaInicio || !fechaFin) {
        Swal.fire(
            'Fechas requeridas',
            'Debes seleccionar una fecha de inicio y una fecha fin.',
            'warning'
        );
        return;
    }

    if (fechaInicio > fechaFin) {
        Swal.fire(
            'Rango inválido',
            'La fecha inicio no puede ser mayor que la fecha fin.',
            'warning'
        );
        return;
    }

    // ===== PETICIÓN =====
    fetch("ajustesEq.aspx/BuscarHistorialEquipoPorFechas", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
            id_equipo: id_equipo,
            fechaInicio: fechaInicio,
            fechaFin: fechaFin
        })
    })
    .then(res => res.json())
    .then(data => {

        const historial = JSON.parse(data.d);
        const tbody = document.getElementById("tablaHistorialEquipo");
        tbody.innerHTML = "";

        if (!historial || historial.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align:center;">
                        No hay historial en este rango de fechas.
                    </td>
                </tr>`;
            return;
        }

        historial.forEach(registro => {

            // Fecha limpia
            const fecha = (registro.fecha || "").split(" ")[0];

            // Hora limpia
            let hora = registro.hora || "";
            if (hora.includes(" ")) hora = hora.split(" ")[1];
            hora = hora.substring(0, 8);

            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${registro.responsable || ""}</td>
                <td>${registro.matricula || ""}</td>
                <td>${fecha}</td>
                <td>${hora}</td>
                <td>${registro.tipo_actividad || ""}</td>
            `;

            tbody.appendChild(tr);
        });
    })
    .catch(() => {
        document.getElementById("tablaHistorialEquipo").innerHTML = `
            <tr>
                <td colspan="5" style="color:red;text-align:center;">
                    Error al buscar historial.
                </td>
            </tr>`;
    });
}
