// ===============================
// ELIMINAR EQUIPO – eliminarEq.js
// ===============================

let equipoSeleccionadoParaEliminar = null;

document.addEventListener("DOMContentLoaded", function () {

    const modalEliminar = document.getElementById('modalEliminarEquipo');
    if (modalEliminar) {
        M.Modal.init(modalEliminar, {
            dismissible: true
        });
    }

    cargarEqParaEliminacion();
});


// ===============================
// CARGAR EQUIPOS PARA ELIMINACIÓN
// ===============================
function cargarEqParaEliminacion() {

    $.ajax({
        type: "POST",
        url: "EliminarEq.aspx/extraerEqParaEliminacion",
        data: '{}',
        contentType: "application/json; charset=utf-8",
        dataType: "json",

        success: function (response) {

            if (!response || !response.d) return;

            let equipos = response.d;
            if (typeof equipos === "string") {
                equipos = JSON.parse(equipos);
            }

            if (!Array.isArray(equipos)) return;

            const contenedor = document.getElementById("ks-eliminar-equipos");
            if (!contenedor) return;

            contenedor.innerHTML = '';

            equipos.forEach(equipo => {

                if (equipo.error) return;

                const col = document.createElement("div");
                col.className = "col s4 m3 l2 equipo-item";
                col.dataset.etqEquipo = (equipo.etq_equipo || "").toLowerCase();

                const wrapper = document.createElement("div");
                wrapper.className = "icono-wrapper";

                const icono = document.createElement("i");
                icono.className =
                    "material-icons large " +
                    (parseInt(equipo.id_status) === 1 ? "grey-text" : "green-text") +
                    " text-darken-3";
                icono.textContent = "desktop_mac";
                icono.style.cursor = "pointer";

                icono.onclick = function () {
                    abrirModalEliminarEquipo(
                        parseInt(equipo.id_equipo),
                        equipo.no_equipo,
                        equipo.etq_equipo,
                        parseInt(equipo.id_status)
                    );
                };

                const badge = document.createElement("div");
                badge.className = "medallita-equipo";
                badge.textContent = equipo.etq_equipo || "";

                wrapper.appendChild(icono);
                wrapper.appendChild(badge);
                col.appendChild(wrapper);
                contenedor.appendChild(col);
            });
        },

        error: function (err) {
            console.error("Error cargando equipos:", err);
            Swal.fire("Error", "No se pudieron cargar los equipos", "error");
        }
    });
}


// ===============================
// ABRIR MODAL
// ===============================
function abrirModalEliminarEquipo(id_equipo, no_equipo, etq_equipo, id_status) {

    equipoSeleccionadoParaEliminar = id_equipo;

    const modal = document.getElementById('modalEliminarEquipo');
    if (!modal) return;

    document.getElementById('modalEliminarEquipo_noEquipo').textContent = no_equipo;
    document.getElementById('modalEliminarEquipo_etq').textContent = etq_equipo;

    const icono = document.getElementById('modalEliminarEquipo_icono');
    icono.style.color = (id_status === 1) ? "grey" : "green";

    M.Modal.getInstance(modal).open();
}


// ===============================
// CERRAR MODAL
// ===============================
function cerrarModal() {
    const modal = document.getElementById('modalEliminarEquipo');
    if (modal) {
        M.Modal.getInstance(modal).close();
    }
}


// ===============================
// CONFIRMAR ELIMINACIÓN
// ===============================
function confirmarEliminacion() {

    if (!equipoSeleccionadoParaEliminar) {
        Swal.fire(
            "Sin selección",
            "No hay equipo seleccionado para eliminar.",
            "warning"
        );
        return;
    }

    $.ajax({
        type: "POST",
        url: "EliminarEq.aspx/ElimincaciondeEquipo",
        data: JSON.stringify({ id_equipo: equipoSeleccionadoParaEliminar }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",

        success: function (response) {

            const msg = response.d || "";

            if (msg.toLowerCase().includes("error")) {
                Swal.fire("Error", msg, "error");
                return;
            }

            Swal.fire("Equipo eliminado", "success");

            cerrarModal();
            equipoSeleccionadoParaEliminar = null;

            // 🔄 Recargar esta vista
            cargarEqParaEliminacion();

            // 🔄 Preparado para sinergia con otros módulos
            if (typeof cargarEquiposEliminados === "function") {
                cargarEquiposEliminados();
            }
        },

        error: function (err) {
            console.error(err);
            Swal.fire(
                "Error",
                err.responseText || "No se pudo eliminar el equipo",
                "error"
            );
        }
    });
}


// ===============================
// FILTRO DE EQUIPOS
// ===============================
function filtrarEquiposTest4() {

    const input = document.getElementById("ks-search-eliminar-eq");
    if (!input) return;

    const filtro = input.value.trim().toLowerCase();
    const items = document.querySelectorAll(".equipo-item");

    items.forEach(el => {
        const etq = el.dataset.etqEquipo || "";
        el.style.display = etq.includes(filtro) ? "" : "none";
    });
}
