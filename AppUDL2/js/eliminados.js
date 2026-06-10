// ===============================
// ELIMINADOS – eliminados.js
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    // Modal
    const modal = document.getElementById("modalEquipoEliminado");
    if (modal) {
        M.Modal.init(modal, {
            dismissible: true
        });
    }

    // Cargar lista
    cargarEquiposEliminados();

    // Filtro
    const input = document.getElementById("ks-search-eliminados-eq");
    if (input) {
        input.addEventListener("input", function () {
            filtrarEquiposEliminados(this.value);
        });
    }
});


// ===============================
// CARGAR EQUIPOS ELIMINADOS
// ===============================
async function cargarEquiposEliminados() {

    try {

        const res = await fetch("eliminados.aspx/ObtenerEquiposEliminados", {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({})
        });

        const data = await res.json();

        if (!data || !data.d) return;

        let equipos = data.d;
        if (typeof equipos === "string") equipos = JSON.parse(equipos);
        if (!Array.isArray(equipos)) return;

        // 🔥 TRAER FECHA + HORA PARA CADA EQUIPO
        const equiposConFecha = await Promise.all(
            equipos.map(async eq => {

                try {

                    const resDet = await fetch("eliminados.aspx/ObtenerDatosEquipoEliminado", {
                        method: "POST",
                        headers: { "Content-Type": "application/json; charset=utf-8" },
                        body: JSON.stringify({ id_equipo: parseInt(eq.id_equipo) })
                    });

                    const detData = await resDet.json();

                    if (!detData || !detData.d) return eq;

                    let det = detData.d;
                    if (typeof det === "string") det = JSON.parse(det);

                    return {
                        ...eq,
                        fecha_baja: det.fecha_baja || null,
                        hora_baja: det.hora_baja || null
                    };

                } catch {
                    return eq;
                }

            })
        );

        // 🔥 ORDENAR YA CON FECHA REAL
        equiposConFecha.sort((a, b) => {

            const A = new Date((a.fecha_baja || "1900-01-01") + "T" + (a.hora_baja || "00:00"));
            const B = new Date((b.fecha_baja || "1900-01-01") + "T" + (b.hora_baja || "00:00"));

            return B - A;
        });

        // 🔥 PINTAR
        const contenedor = document.getElementById("ks-eliminados-equipos");
        if (!contenedor) return;

        contenedor.innerHTML = "";

        equiposConFecha.forEach(equipo => {

            if (equipo.error) return;

            const item = document.createElement("div");
            item.className = "ks-eliminado-item";
            item.dataset.noSerie = (equipo.no_serie || "").toLowerCase();

            const wrapper = document.createElement("div");
            wrapper.className = "icono-wrapper";

            const icono = document.createElement("i");
            icono.className = "material-icons large black-text";
            icono.textContent = "desktop_mac";
            icono.style.cursor = "pointer";

            icono.onclick = function () {
                abrirModalEquipoEliminado(parseInt(equipo.id_equipo));
            };

            const badgeText = (equipo.no_equipo || equipo.etq_equipo || "");
            if (badgeText) {
                const badge = document.createElement("div");
                badge.className = "medallita-equipo";
                badge.textContent = badgeText;
                wrapper.appendChild(badge);
            }

            wrapper.appendChild(icono);
            item.appendChild(wrapper);

            const p = document.createElement("div");
            p.className = "ks-eliminado-serie";
            p.textContent = equipo.no_serie || "SIN SERIE";

            item.appendChild(p);
            contenedor.appendChild(item);
        });

    } catch (err) {
        console.error("Error al cargar eliminados:", err);
    }
}


// ===============================
// ABRIR MODAL EQUIPO ELIMINADO
// ===============================
function abrirModalEquipoEliminado(id_equipo) {

    fetch("eliminados.aspx/ObtenerDatosEquipoEliminado", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ id_equipo: id_equipo })
    })
    .then(res => res.json())
    .then(data => {

        if (!data || !data.d) return;

        let eq = data.d;
        if (typeof eq === "string") {
            eq = JSON.parse(eq);
        }

        if (!eq || eq.error) return;

        // ICONO
        const icono = document.getElementById("modalEquipoEliminado_icono");
        if (icono) {
            icono.className = "material-icons ks-modal-eliminados-icon";
            icono.textContent = "desktop_mac";
        }

        // DATOS
        const noEq = document.getElementById("modalEquipoEliminado_noEquipo");
        const modelo = document.getElementById("modalEquipoEliminado_modelo");
        const noSerie = document.getElementById("modalEquipoEliminado_noSerie");
        const status = document.getElementById("modalEquipoEliminado_status");
        const fechaBaja = document.getElementById("modalEquipoEliminado_fechaBaja");
        const horaBaja = document.getElementById("modalEquipoEliminado_horaBaja");

        if (noEq) noEq.textContent = eq.no_equipo || "";
        if (modelo) modelo.textContent = eq.modelo || "";
        if (noSerie) noSerie.textContent = eq.no_serie || "";
        if (status) status.textContent = eq.name_status || "";
        if (fechaBaja) fechaBaja.textContent = eq.fecha_baja || "";
        if (horaBaja) horaBaja.textContent = eq.hora_baja || "";

        const modal = document.getElementById("modalEquipoEliminado");
        if (modal) {
            M.Modal.getInstance(modal).open();
        }
    })
    .catch(err => console.error("Error al obtener equipo eliminado:", err));
}


// ===============================
// FILTRO (NO_SERIE)
// ===============================
function filtrarEquiposEliminados(filtro) {

    const f = (filtro || "").toLowerCase();
    const items = document.querySelectorAll(".ks-eliminado-item");

    items.forEach(el => {
        const noSerie = el.dataset.noSerie || "";
        el.style.display = noSerie.includes(f) ? "" : "none";
    });
}



function ordenarEquiposPorBaja(equipos) {

    function parseFecha(fecha, hora){

        if(!fecha) return new Date(0);

        // dd/MM/yyyy  → yyyy-MM-dd
        const partes = fecha.split("/");

        if(partes.length === 3){
            fecha = `${partes[2]}-${partes[1]}-${partes[0]}`;
        }

        return new Date(fecha + " " + (hora || "00:00:00"));
    }

    return equipos.sort((a, b) => {

        const A = parseFecha(a.fecha_baja, a.hora_baja);
        const B = parseFecha(b.fecha_baja, b.hora_baja);

        return B - A;
    });
}
