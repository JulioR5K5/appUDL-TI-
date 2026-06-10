let cards = [];
let modalBloqueo = null;
let alumnoActivo = null;
let modalDesbloqueo = null;
let modalAsignarEq;
let modalEqAsignado;
let seleccionCambioEquipo = null; 
let modalHistorial = null;

document.addEventListener("DOMContentLoaded", function () {

    // ===== CONTENEDORES =====
    const contenedor = document.getElementById("listaAlumnos");
    const template = document.getElementById("alumnoTemplate");

    // =====================
    // INIT
    // =====================
    setFechaBloqueoActual();
    bloquearFechasPasadas();
    setButtonsType();
    initModal();
    bloquearESC();
    bindCalculoDias();
    bindBuscador();
    bindCancelarModal();
    bindConfirmarBloqueo();
    initModalDesbloqueoAlumno();
    bindConfirmarDesbloqueo();
    initModalAsignacion()
    cargarEquiposDisponiblesforAlumnos();
    cargarEquiposDisponiblesforAlumnosconEquipo()
    initModalEqAsignado();
    initModalHistorial();
    bindHistorialFiltros();
    // =====================
    // PRIMERO ACTUALIZA, LUEGO CARGA
    // =====================
actualizarDiasBloqueado(function () {
    desbloquearAlumnosAutomaticamente(function () {
        cargarAlumnos();
    });


    bindSelectAsignarEquipo();
    bindSelectCambiarEquipo()
    bindConfirmarAsignacion();
    bindConfirmarCambiosAsignacion()

});


    // =====================
    // FUNCIONES
    // =====================

    function setFechaBloqueoActual() {
        const hoy = new Date();
        const fechaFormateada =
            String(hoy.getDate()).padStart(2, "0") + "/" +
            String(hoy.getMonth() + 1).padStart(2, "0") + "/" +
            hoy.getFullYear();

        document.getElementById("fechaBloqueoActual").textContent = fechaFormateada;
    }

    function bloquearFechasPasadas() {
        const hoy = new Date();
        const inputFecha = document.getElementById("fechaBloqueo");

        const yyyy = hoy.getFullYear();
        const mm = String(hoy.getMonth() + 1).padStart(2, "0");
        const dd = String(hoy.getDate()).padStart(2, "0");

        inputFecha.min = yyyy + "-" + mm + "-" + dd;
    }

    function setButtonsType() {
        document.querySelectorAll("form button").forEach(function (b) {
            b.type = "button";
        });
    }

    function initModal() {
        const modalElem = document.getElementById("modalBloquearAlumno");
        modalBloqueo = M.Modal.init(modalElem, {
            dismissible: true
        });
    }

    function initModalDesbloqueoAlumno() {
        const modalElem = document.getElementById("modalDesbloquearAlumno");
        modalDesbloqueo = M.Modal.init(modalElem, {
            dismissible: true
        });
    }

    function initModalAsignacion() {
        const modalElem = document.getElementById("modalAsignarEquipo");

        modalAsignarEq = M.Modal.init(modalElem, {
            dismissible: true,
            onCloseEnd: function () {

                const select = document.getElementById("selectEquipoAsignar");
                if (select) select.value = "";

                document.getElementById("asigModelo").textContent = "—";
                document.getElementById("asigSerie").textContent = "—";
                document.getElementById("asigEtiqueta").textContent = "—";

            }
        });
    }
        
        
    function initModalEqAsignado() {
        const modalElem = document.getElementById("modalEquipoAsignado");
        modalEqAsignado = M.Modal.init(modalElem, {
            dismissible: true
        });
    }


        function initModalHistorial() {
            const modalElem = document.getElementById("modalHistorialAlumno");
            modalHistorial = M.Modal.init(modalElem, {
                dismissible: true
            });
        }


    function bloquearESC() {
        document.addEventListener("keydown", function (e) {
            if (modalBloqueo && modalBloqueo.isOpen && e.keyCode === 27) {
                e.preventDefault();
                e.stopImmediatePropagation();
                return false;
            }
        }, true);
    }

    function bindCalculoDias() {
        const inputFechaDesbloqueo = document.getElementById("fechaBloqueo");
        const spanDias = document.getElementById("diasBloqueado");

        inputFechaDesbloqueo.addEventListener("change", function () {

            if (!this.value) {
                spanDias.textContent = "0";
                return;
            }

            const hoy = new Date();
            hoy.setHours(0, 0, 0, 0);

            const fechaFin = new Date(this.value + "T00:00:00");

            if (fechaFin <= hoy) {
                spanDias.textContent = "0";
                this.value = "";

                Swal.fire({
                    icon: "warning",
                    title: "Fecha no válida",
                    text: "La fecha de término debe ser posterior al día de hoy.",
                    confirmButtonColor: "#0b2a5b"
                });

                return;
            }

            const diffTime = fechaFin.getTime() - hoy.getTime();
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            spanDias.textContent = diffDays;
        });
    }

    function bindBuscador() {
        const inputBuscador = document.getElementById("buscadorAlumnos");

        inputBuscador.addEventListener("input", function () {
            const t = this.value.toLowerCase().trim();
            cards.forEach(function (c) {
                c.elemento.style.display =
                    (c.nombre.includes(t) || c.matricula.includes(t))
                        ? "block"
                        : "none";
            });
        });
    }

    function bindCancelarModal() {
        const btnCancelar = document.querySelector(".ks-btn-cancelar.modal-close");
        if (btnCancelar) {
            btnCancelar.addEventListener("click", function (e) {
                e.preventDefault();
                e.stopPropagation();
                modalBloqueo.close();
            });
        }
    }

    function bindConfirmarBloqueo() {
        document.getElementById("btnConfirmarBloqueo").addEventListener("click", function () {

            const id_alumno = alumnoActivo;
            const id_user = document.getElementById("ks-id-admin").value || "NO_ID_USER";
            const fe_bloq = document.getElementById("fechaBloqueoActual").textContent;
            const fe_desbloc = document.getElementById("fechaBloqueo").value;
            const day_block = document.getElementById("diasBloqueado").textContent;
            const descrip_block = document.getElementById("descripBlock").value.trim();

            if (!id_alumno || !fe_desbloc || day_block === "0" || descrip_block === "") {
                Swal.fire({
                    icon: "error",
                    title: "Datos incompletos",
                    text: "Verifica fecha de término y descripción.",
                    confirmButtonColor: "#0b2a5b"
                });
                return;
            }

            enviarBloqueo({
                id_alumno: id_alumno,
                id_user: id_user,
                fe_bloq: fe_bloq,
                fe_desbloc: fe_desbloc,
                day_block: day_block,
                descrip_block: descrip_block
            });
        });
    }

    function cargarAlumnos() {
    fetch("alumnos.aspx/ObtenerAlumnosActivos", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({})
    })
        .then(function (r) { return r.json(); })
        .then(function (data) {

            let alumnos = data.d;
            if (typeof alumnos === "string") alumnos = JSON.parse(alumnos);

            renderAlumnos(alumnos);

        })
        .catch(function (err) {
            console.error("Error al cargar alumnos:", err);
        });
}

function renderAlumnos(alumnos) {

    // ✅ SIEMPRE toma el DOM aquí (sin redeclarar después)
    const contenedor = document.getElementById("listaAlumnos");
    const template = document.getElementById("alumnoTemplate");

    // ✅ ahora sí, ya existe contenedor
    contenedor.innerHTML = "";
    cards = [];

    alumnos.forEach(function (al) {

        const card = template.cloneNode(true);
        card.style.display = "block";

        card.querySelector(".nombre").textContent = al.nombre;
        card.querySelector(".matricula").textContent = al.matricula;
        card.querySelector(".grupo").textContent = al.grupo;

        const img = card.querySelector(".ks-alumno-img");
        img.src = (al.imagen && al.imagen !== "") ? al.imagen : "assets/img/Leo1.png";

        const btnLock = card.querySelector(".ks-btn-lock");
        btnLock.type = "button";
        btnLock.value = al.block_Al;

        if (al.block_Al == 1) btnLock.classList.add("bloqueado");
        else btnLock.classList.remove("bloqueado");

        btnLock.onclick = function (e) {
            e.preventDefault();
            e.stopPropagation();

            if (!this.classList.contains("bloqueado")) {

                alumnoActivo = al.id_alumno;

                document.getElementById("modalNombreAlumno").textContent = al.nombre;
                document.getElementById("modalImgAlumno").src = img.src;
                document.getElementById("fechaBloqueo").value = "";
                document.getElementById("diasBloqueado").textContent = "0";

                const txt = document.getElementById("descripBlock");
                if (txt) txt.value = "";

                modalBloqueo.open();

            } else {

                alumnoActivo = al.id_alumno;

                document.getElementById("modalNombreAlumnoDesb").textContent = al.nombre;
                document.getElementById("modalImgAlumnoDesb").src = img.src;

                document.getElementById("fechaBloqueoDesb").textContent = al.fe_bloq || "";
                document.getElementById("fechaDesbloqueoDesb").textContent = al.fe_desbloc || "";
                document.getElementById("diasBloqueadoDesb").textContent = al.day_block || "";
                document.getElementById("descripBlockDesb").textContent = al.descrip_block || "";

                const txtDesb = document.getElementById("descripDesbloqueo");
                if (txtDesb) txtDesb.value = "";

                obtenerUltimoBloqueoAlumno(alumnoActivo);
            }
        };

        const btnAsignacion = card.querySelector(".ks-btn-asignacion");
        btnAsignacion.type = "button";
        aplicarEstadoAsignacion(btnAsignacion, al.asig_eq);

        btnAsignacion.onclick = function (e) {
            e.preventDefault();
            e.stopPropagation();

            alumnoActivo = al.id_alumno;

            if (al.asig_eq === null || al.asig_eq === undefined || al.asig_eq === 0) {
                modalAsignarEq.open();
            } else {
                modalEqAsignado.open();

                const select = document.getElementById("selectEquipoAsignado");
                if (select) {
                    select.value = al.asig_eq;
                    obtenerDatosEquipoparaCambio(al.asig_eq);
                }
            }
        };

        const btnHist = card.querySelector(".ks-btn-historial");

        if (btnHist) {
            btnHist.type = "button";

            btnHist.onclick = function (e) {
                e.preventDefault();
                e.stopPropagation();

                alumnoActivo = al.id_alumno;

                // Cargar datos visuales
                document.getElementById("historialNombreAlumno").textContent = al.nombre;
                document.getElementById("historialImgAlumno").src = img.src;

                modalHistorial.open();
            };
        }

        contenedor.appendChild(card);

        cards.push({
            elemento: card,
            id_alumno: al.id_alumno,
            nombre: (al.nombre || "").toLowerCase(),
            matricula: (al.matricula || "").toLowerCase(),
            asig_eq: al.asig_eq
        });
    });
}



    function enviarBloqueo(payload) {

        fetch("alumnos.aspx/RegistrarBloqueoAlumno", {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify(payload)
        })
            .then(function (r) { return r.json(); })
            .then(function (data) {

                let res = data.d;

                if (typeof res === "string") {
                    const t = res.trim();
                    if (t.startsWith("{")) {
                        res = JSON.parse(t);
                    } else if (t.toLowerCase().startsWith("error")) {
                        Swal.fire({
                            icon: "error",
                            title: "Error",
                            text: t,
                            confirmButtonColor: "#0b2a5b"
                        });
                        return;
                    }
                }

                if (res && res.error) {
                    Swal.fire({
                        icon: "error",
                        title: "Error",
                        text: res.error,
                        confirmButtonColor: "#0b2a5b"
                    });
                    return;
                }

                Swal.fire({
                    icon: "success",
                    title: "Alumno bloqueado",
                    confirmButtonColor: "#0b2a5b"
                }).then(function () {
                    modalBloqueo.close();
                    cargarAlumnos();
                });

            })
            .catch(function (err) {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "No se pudo registrar el bloqueo.",
                    confirmButtonColor: "#0b2a5b"
                });
                console.error(err);
            });
    }

    function obtenerUltimoBloqueoAlumno(id_alumno) {

        fetch("alumnos.aspx/ObtenerUltimoBloqueoAlumno", {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({ id_alumno: id_alumno })
        })
            .then(function (r) { return r.json(); })
            .then(function (data) {

                let res = data.d;
                if (typeof res === "string") res = JSON.parse(res);

                if (res.error) {
                    Swal.fire({
                        icon: "error",
                        title: "Error",
                        text: res.error,
                        confirmButtonColor: "#0b2a5b"
                    });
                    return;
                }

            const feBloqFormateada = swapDiaMes(parseFechaDotNet(res.fe_bloq));      // ← SOLO ESTA
            const feDesbFormateada = parseFechaDotNet(res.fe_desbloc);              

            document.getElementById("fechaBloqueoDesb").textContent = feBloqFormateada;
            document.getElementById("fechaDesbloqueoDesb").textContent = feDesbFormateada;


                document.getElementById("diasBloqueadoDesb").textContent = res.day_block || "";
                document.getElementById("descripBlockDesb").textContent = res.descrip_block || "";

                modalDesbloqueo.open();
            })
            .catch(function (err) {
                console.error("Error al obtener bloqueo:", err);
            });
    }

            function parseFechaDotNet(fecha) {
                if (!fecha) return "";

                const match = /\/Date\((\d+)\)\//.exec(fecha);
                if (!match) return "";

                const d = new Date(parseInt(match[1], 10));

                const dd = String(d.getUTCDate()).padStart(2, "0");
                const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
                const yyyy = d.getUTCFullYear();

                return dd + "-" + mm + "-" + yyyy;
            }



        function swapDiaMes(fechaDDMMYYYY) {
            if (!fechaDDMMYYYY) return "";
            const p = fechaDDMMYYYY.split("-");
            if (p.length !== 3) return fechaDDMMYYYY;
            return p[1] + "-" + p[0] + "-" + p[2]; // MM-DD-YYYY -> DD-MM-YYYY
        }



    function enviarDesbloqueo(payload) {

        fetch("alumnos.aspx/DesbloquearAlumnoAntesDeTiempo", {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify(payload)
        })
            .then(function (r) { return r.json(); })
            .then(function (data) {

                let res = data.d;

                if (typeof res === "string") {
                    const t = res.trim();
                    if (t.startsWith("{")) {
                        res = JSON.parse(t);
                    } else if (t.toLowerCase().startsWith("error")) {
                        Swal.fire({
                            icon: "error",
                            title: "Error",
                            text: t,
                            confirmButtonColor: "#0b2a5b"
                        });
                        return;
                    }
                }

                if (res && res.error) {
                    Swal.fire({
                        icon: "error",
                        title: "Error",
                        text: res.error,
                        confirmButtonColor: "#0b2a5b"
                    });
                    return;
                }

                Swal.fire({
                    icon: "success",
                    title: "El alumno fue desbloqueado correctamente",
                    confirmButtonColor: "#0b2a5b"
                }).then(function () {
                    modalDesbloqueo.close();
                    cargarAlumnos();
                });

            })
            .catch(function (err) {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "No se pudo desbloquear al alumno.",
                    confirmButtonColor: "#0b2a5b"
                });
                console.error(err);
            });
    }

    function bindConfirmarDesbloqueo() {

        document.getElementById("btnDesbloquearAlumno").addEventListener("click", function () {

            const id_alumno = alumnoActivo;
            const id_user = document.getElementById("ks-id-admin").value || "NO_ID_USER";

            const fec_problock = fechaISO(
                document.getElementById("fechaBloqueoDesb").textContent
            );

            const fec_prodesblock = fechaISO(
                document.getElementById("fechaDesbloqueoDesb").textContent
            );

            const hoy = new Date();
            const fe_desbloqueado =
                hoy.getFullYear() + "-" +
                String(hoy.getMonth() + 1).padStart(2, "0") + "-" +
                String(hoy.getDate()).padStart(2, "0");

            let descripcion_desblock =
                document.getElementById("descripDesbloqueo").value.trim();

            if (descripcion_desblock === "") {
                descripcion_desblock = "el administrador nos justifico el desbloqueo";
            }

            if (!id_alumno || !fec_problock || !fec_prodesblock) {
                Swal.fire({
                    icon: "error",
                    title: "Datos incompletos",
                    text: "No se pudo procesar el desbloqueo.",
                    confirmButtonColor: "#0b2a5b"
                });
                return;
            }

            enviarDesbloqueo({
                id_alumno: id_alumno,
                id_user: id_user,
                fec_problock: fec_problock,
                fec_prodesblock: fec_prodesblock,
                fe_desbloqueado: fe_desbloqueado,
                descripcion_desblock: descripcion_desblock
            });
        });
    }

function fechaISO(fechaTexto) {
    if (!fechaTexto) return null;

    const p = fechaTexto.split("-"); // ← CAMBIO AQUÍ

    if (p.length !== 3) return null;

    return p[2] + "-" + p[1] + "-" + p[0];
}


    function actualizarDiasBloqueado(onDone) {

        fetch("alumnos.aspx/ActualizarDiasBloqueado", {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({})
        })
            .then(function (r) { return r.json(); })
            .then(function (data) {

                let res = data.d;
                if (typeof res === "string") res = JSON.parse(res);

                if (res && res.error) {
                    console.error("ActualizarDiasBloqueado:", res.error);
                    if (typeof onDone === "function") onDone();
                    return;
                }

                if (typeof onDone === "function") onDone();

            })
            .catch(function (err) {
                console.error("Error al actualizar días bloqueados:", err);
                if (typeof onDone === "function") onDone();
            });
    }


    function desbloquearAlumnosAutomaticamente(onDone) {

            fetch("alumnos.aspx/DesbloquearAlumnosAutomaticamente", {
                method: "POST",
                headers: { "Content-Type": "application/json; charset=utf-8" },
                body: JSON.stringify({})
            })
            .then(function (r) { return r.json(); })
            .then(function (data) {

                let res = data.d;

                if (typeof res === "string") {
                    const t = res.trim();
                    if (t.startsWith("{")) {
                        res = JSON.parse(t);
                    } else if (t.toLowerCase().startsWith("error")) {
                        console.error("Desbloqueo automático:", t);
                        if (typeof onDone === "function") onDone();
                        return;
                    }
                }

                if (res && res.error) {
                    console.error("Desbloqueo automático:", res.error);
                    if (typeof onDone === "function") onDone();
                    return;
                }

                if (res && res.desbloqueados > 0) {
                    console.log("Alumnos desbloqueados automáticamente:", res.desbloqueados);
                }

                if (typeof onDone === "function") onDone();

            })
            .catch(function (err) {
                console.error("Error al ejecutar desbloqueo automático:", err);
                if (typeof onDone === "function") onDone();
            });
        }

        function aplicarEstadoAsignacion(btnAsignacion, asig_eq) {

            if (!asig_eq || asig_eq === "0") {
                btnAsignacion.classList.add("inactivo");
            } else {
                btnAsignacion.classList.remove("inactivo");
            }
        }



            function cargarEquiposDisponiblesforAlumnos() {

                fetch("alumnos.aspx/ObtenerEquiposDisponibles", {
                    method: "POST",
                    headers: { "Content-Type": "application/json; charset=utf-8" },
                    body: JSON.stringify({})
                })
                .then(function (r) { return r.text(); })
                .then(function (txt) {

                    // Si aquí viene HTML, verás el error real
                    // console.log(txt);

                    let data;
                    try {
                        data = JSON.parse(txt);
                    } catch (e) {
                        console.error("Respuesta NO JSON (probable 500):", txt);
                        return;
                    }

                    let equipos = data.d;
                    if (typeof equipos === "string") equipos = JSON.parse(equipos);

                    const select = document.getElementById("selectEquipoAsignar");

                    select.innerHTML = '<option value="" disabled selected>Seleccionar equipo</option>';

                    equipos.forEach(function (eq) {
                        const option = document.createElement("option");
                        option.value = eq.id_equipo;
                        option.textContent = eq.etq_equipo;
                        select.appendChild(option);
                    });

                    

                })
                .catch(function (err) {
                    console.error("Error al cargar equipos:", err);
                });

            }

            function bindSelectAsignarEquipo() {

                const selectAsignar = document.getElementById("selectEquipoAsignar");
                if (!selectAsignar) return;

                selectAsignar.addEventListener("focus", function () {
                    this.size = 6;
                });

                selectAsignar.addEventListener("change", function () {

                    this.size = 1;

                    const idEquipoSeleccionado = this.value;

                    obtenerDatosEquipoSeleccionado(idEquipoSeleccionado);

                });


                selectAsignar.addEventListener("blur", function () {
                    this.size = 1;
                });
            }

            function cargarEquiposDisponiblesforAlumnosconEquipo() {

                fetch("alumnos.aspx/ObtenerEquiposDisponibles", { 
                    method: "POST",
                    headers: { "Content-Type": "application/json; charset=utf-8" },
                    body: JSON.stringify({})
                })
                .then(function (r) { return r.text(); })
                .then(function (txt) {

                    let data;
                    try {
                        data = JSON.parse(txt);
                    } catch (e) {
                        console.error("Respuesta NO JSON (probable 500):", txt);
                        return;
                    }

                    let equipos = data.d;
                    if (typeof equipos === "string") equipos = JSON.parse(equipos);

                    const select = document.getElementById("selectEquipoAsignado");
                    select.innerHTML = '';

                    // 🔹 Placeholder
                    const optSeleccionar = document.createElement("option");
                    optSeleccionar.value = "";
                    optSeleccionar.disabled = true;
                    optSeleccionar.selected = true;
                    optSeleccionar.textContent = "Seleccionar equipo";
                    select.appendChild(optSeleccionar);

                    // 🔹 Opción quitar asignación (acción)
                    const optQuitar = document.createElement("option");
                    optQuitar.value = "8";
                    optQuitar.textContent = "Quitar asignación";
                    select.appendChild(optQuitar);

                    // 🔹 Equipos reales
                    equipos.forEach(function (eq) {
                        const option = document.createElement("option");
                        option.value = eq.id_equipo;
                        option.textContent = eq.etq_equipo;
                        select.appendChild(option);
                    });

                })
                .catch(function (err) {
                    console.error("Error al cargar equipos:", err);
                });
            }



                function bindSelectCambiarEquipo() {

                    const selectAsignar = document.getElementById("selectEquipoAsignado");
                    if (!selectAsignar) return;

                    selectAsignar.addEventListener("focus", function () {
                        this.size = 6;
                    });

                    selectAsignar.addEventListener("change", function () {

                        this.size = 1;

                        const valueSeleccionado = this.value;

                        // 🔥 SI ELIGE QUITAR ASIGNACIÓN (value = "8")
                        if (valueSeleccionado === "8") {

                            // Buscar alumno actual en cards[]
                            const alumno = cards.find(c => String(c.id_alumno) === String(alumnoActivo));

                            // Guardar la intención + equipo real actual
                            seleccionCambioEquipo = {
                                modo: "DESASIGNAR",
                                id_equipo_real: (alumno && alumno.asig_eq) ? alumno.asig_eq : null
                            };

                            // Mostrar datos del equipo REAL (asig_eq), NO el value "8"
                            if (seleccionCambioEquipo.id_equipo_real) {
                                obtenerDatosEquipoparaCambio(String(seleccionCambioEquipo.id_equipo_real));
                            } else {
                                document.getElementById("asignadoModelo").textContent = "—";
                                document.getElementById("asignadoSerie").textContent = "—";
                                document.getElementById("asignadoEtiqueta").textContent = "—";
                            }

                            return;
                        }

                        // 🔹 SI SELECCIONA UN EQUIPO REAL (CAMBIO)
                        seleccionCambioEquipo = {
                            modo: "CAMBIAR",
                            id_equipo_nuevo: valueSeleccionado
                        };

                        obtenerDatosEquipoparaCambio(valueSeleccionado);
                    });

                    selectAsignar.addEventListener("blur", function () {
                        this.size = 1;
                    });
                }




           function obtenerDatosEquipoSeleccionado(id_equipo) {

            // ✅ Si es "Sin asignación" (null / vacío) → limpiar modal y salir
            if (id_equipo === null || id_equipo === undefined || id_equipo === "" || id_equipo === "null") {

                document.getElementById("asigModelo").textContent = "—";
                document.getElementById("asigSerie").textContent = "—";
                document.getElementById("asigEtiqueta").textContent = "—";

                return;
            }

            fetch("alumnos.aspx/ObtenerDatosEquipoSeleccionado", {
                method: "POST",
                headers: { "Content-Type": "application/json; charset=utf-8" },
                body: JSON.stringify({ id_equipo: id_equipo })
            })
            .then(function (r) { return r.json(); })
            .then(function (data) {

                let res = data.d;
                if (typeof res === "string") res = JSON.parse(res);

                if (res.error) {
                    console.error(res.error);
                    return;
                }

                document.getElementById("asigModelo").textContent = res.modelo || "—";
                document.getElementById("asigSerie").textContent = res.no_serie || "—";
                document.getElementById("asigEtiqueta").textContent = res.etq_equipo || "—";

            })
            .catch(function (err) {
                console.error("Error al obtener datos del equipo:", err);
            });
        }

   function obtenerDatosEquipoparaCambio(id_equipo) {

    // ✅ Blindaje: si llega vacío / null, limpia y sale
    if (id_equipo === null || id_equipo === undefined || id_equipo === "" || id_equipo === "null") {
        document.getElementById("asignadoModelo").textContent = "—";
        document.getElementById("asignadoSerie").textContent = "—";
        document.getElementById("asignadoEtiqueta").textContent = "—";
        return;
    }

    fetch("alumnos.aspx/ObtenerDatosEquipoSeleccionado", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ id_equipo: id_equipo })
    })
    .then(function (r) { return r.json(); })
    .then(function (data) {

        let res = data.d;
        if (typeof res === "string") res = JSON.parse(res);

        if (res.error) {
            console.error(res.error);

            // si no encontró equipo o hubo error, limpias
            document.getElementById("asignadoModelo").textContent = "—";
            document.getElementById("asignadoSerie").textContent = "—";
            document.getElementById("asignadoEtiqueta").textContent = "—";
            return;
        }

        document.getElementById("asignadoModelo").textContent = res.modelo || "—";
        document.getElementById("asignadoSerie").textContent = res.no_serie || "—";
        document.getElementById("asignadoEtiqueta").textContent = res.etq_equipo || "—";

    })
    .catch(function (err) {
        console.error("Error al obtener datos del equipo:", err);

        // por seguridad, limpia
        document.getElementById("asignadoModelo").textContent = "—";
        document.getElementById("asignadoSerie").textContent = "—";
        document.getElementById("asignadoEtiqueta").textContent = "—";
    });
}



        function bindConfirmarAsignacion() {

            const btn = document.getElementById("btnConfirmarAsignacion");
            if (!btn) return;

            btn.addEventListener("click", function () {

                const select = document.getElementById("selectEquipoAsignar");
                const id_equipo = select ? select.value : null;

                const id_admin = document.getElementById("ks-id-admin").value || "NO_ID_USER";
                const id_alumno = alumnoActivo;

                if (!id_alumno) return;

                // 🔹 Obtener nombre y matrícula desde cards[]
                const alumno = cards.find(c => c.id_alumno == id_alumno);

                const nombreAlumno = alumno ? alumno.nombre : "";
                const matriculaAlumno = alumno ? alumno.matricula : "";

                Swal.fire({
                    icon: "question",
                    title: "Confirmar asignación",
                    html: `
                        <p><strong>Equipo asignado al:</strong></p>
                        <p>Alumno: ${nombreAlumno}</p>
                        <p>Matrícula: ${matriculaAlumno}</p>
                    `,
                    showCancelButton: true,
                    confirmButtonText: "Aceptar",
                    cancelButtonText: "Cancelar",
                    confirmButtonColor: "#0b2a5b"
                }).then(function (result) {

                    if (!result.isConfirmed) {

                        // 🔹 Cancelar → limpiar y cerrar
                        select.value = "";
                        document.getElementById("asigModelo").textContent = "—";
                        document.getElementById("asigSerie").textContent = "—";
                        document.getElementById("asigEtiqueta").textContent = "—";
                        modalAsignarEq.close();
                        return;
                    }

                    registrarAsignacionEquipo(id_equipo, id_admin, id_alumno);
                });

            });
        }


        function bindConfirmarCambiosAsignacion() {

    const btn = document.getElementById("btnConfirmarCambiosAsignacion");
    if (!btn) return;

    btn.addEventListener("click", function () {

        if (!seleccionCambioEquipo) return;

        const id_admin = document.getElementById("ks-id-admin").value || "NO_ID_USER";
        const id_alumno = alumnoActivo;

        if (!id_alumno) return;

        const alumno = cards.find(c => String(c.id_alumno) === String(id_alumno));

        const nombreAlumno = alumno ? alumno.nombre : "";
        const matriculaAlumno = alumno ? alumno.matricula : "";

        let mensajeConfirmacion = "";

        if (seleccionCambioEquipo.modo === "DESASIGNAR") {
            mensajeConfirmacion = `
                <p><strong>Se quitará el equipo asignado a:</strong></p>
                <p>Alumno: ${nombreAlumno}</p>
                <p>Matrícula: ${matriculaAlumno}</p>
            `;
        } else {
            mensajeConfirmacion = `
                <p><strong>Se cambiará el equipo de:</strong></p>
                <p>Alumno: ${nombreAlumno}</p>
                <p>Matrícula: ${matriculaAlumno}</p>
            `;
        }

        Swal.fire({
            icon: "question",
            title: "Confirmar cambios",
            html: mensajeConfirmacion,
            showCancelButton: true,
            confirmButtonText: "Aceptar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#0b2a5b"
        }).then(function (result) {

            if (!result.isConfirmed) {
                return;
            }

            // 🔥 DESASIGNAR
           
            if (seleccionCambioEquipo.modo === "DESASIGNAR") {

                if (!seleccionCambioEquipo.id_equipo_real) {
                    Swal.fire("Error", "No hay equipo asignado para desasignar.", "error");
                    return;
                }

                registrarDesasignacionEquipo(
                    seleccionCambioEquipo.id_equipo_real,
                    id_admin,
                    id_alumno
                );

                return;
            }


            // 🔥 CAMBIAR EQUIPO
            if (seleccionCambioEquipo.modo === "CAMBIAR") {
                registrarAsignacionEquipo(
                    seleccionCambioEquipo.id_equipo_nuevo,
                    id_admin,
                    id_alumno
                );
            }
        });

    });
}

          
        function registrarAsignacionEquipo(id_equipo, id_admin, id_alumno) {

            fetch("alumnos.aspx/RegistrarAsignacionEquipo", {
                method: "POST",
                headers: { "Content-Type": "application/json; charset=utf-8" },
                body: JSON.stringify({
                    id_equipo: id_equipo,
                    id_admin: id_admin,
                    id_alumno: id_alumno
                })
            })
            .then(function (r) { return r.json(); })
            .then(function (data) {

                let res = data.d;
                if (typeof res === "string") res = JSON.parse(res);

                if (res.error) {
                    Swal.fire("Error", res.error, "error");
                    return;
                }

                Swal.fire({
                    icon: "success",
                    title: "Asignación registrada",
                    confirmButtonColor: "#0b2a5b"
                }).then(function () {

                    modalAsignarEq.close();
                    cargarAlumnos(); // 🔄 refrescar tarjetas
                    cargarEquiposDisponiblesforAlumnos();
                    cargarEquiposDisponiblesforAlumnosconEquipo();

                    document.getElementById("asigModelo").textContent = "—";
                    document.getElementById("asigSerie").textContent = "—";
                    document.getElementById("asigEtiqueta").textContent = "—";
                });

            })
            .catch(function (err) {
                console.error("Error al registrar asignación:", err);
            });
        }


function registrarDesasignacionEquipo(id_equipo, id_admin, id_alumno) {

    fetch("alumnos.aspx/RegistrarDesasignacionEquipo", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
            id_equipo: id_equipo,
            id_admin: id_admin,
            id_alumno: id_alumno
        })
    })
    .then(function (r) { return r.json(); })
    .then(function (data) {

        let res = data.d;
        if (typeof res === "string") res = JSON.parse(res);

        if (res.error) {
            Swal.fire("Error", res.error, "error");
            return;
        }

        Swal.fire({
            icon: "success",
            title: "Equipo desasignado correctamente",
            confirmButtonColor: "#0b2a5b"
        }).then(function () {

            modalEqAsignado.close();

            seleccionCambioEquipo = null;

            cargarAlumnos();
            cargarEquiposDisponiblesforAlumnos();
            cargarEquiposDisponiblesforAlumnosconEquipo();

            document.getElementById("asignadoModelo").textContent = "—";
            document.getElementById("asignadoSerie").textContent = "—";
            document.getElementById("asignadoEtiqueta").textContent = "—";
        });

    })
    .catch(function (err) {
        console.error("Error al desasignar equipo:", err);
    });
}

function bindHistorialFiltros() {

    const botones = document.querySelectorAll(".ks-btn-hist-filtro");

    botones.forEach(function (btn) {

        btn.addEventListener("click", function () {

            const tipo = this.getAttribute("data-tipo");

            if (!alumnoActivo) return;

            cargarHistorialAlumno(tipo);

        });

    });
}


            function cargarHistorialAlumno(tipo) {

                const tbody = document.getElementById("historialBody");

                tbody.innerHTML = `
                    <tr>
                        <td colspan="4">Cargando...</td>
                    </tr>
                `;

                let url = "";

                if (tipo === "4") url = "alumnos.aspx/ObtenerHistorialPrestamosAlumno";
                else if (tipo === "5") url = "alumnos.aspx/ObtenerHistorialDevolucionesAlumno";
                else if (tipo === "B") url = "alumnos.aspx/ObtenerHistorialBloqueosAlumno";
                else if (tipo === "A") url = "alumnos.aspx/ObtenerHistorialDesbloqueosAlumno";

                fetch(url, {
                    method: "POST",
                    headers: { "Content-Type": "application/json; charset=utf-8" },
                    body: JSON.stringify({ id_alumno: alumnoActivo })
                })
                .then(r => r.json())
                .then(data => {

                    let res = data.d;
                    if (typeof res === "string") res = JSON.parse(res);

                    if (res.error) {
                        tbody.innerHTML = `
                            <tr>
                                <td colspan="4">${res.error}</td>
                            </tr>
                        `;
                        return;
                    }

                    renderHistorialTabla(res, tipo);

                })
                .catch(err => {
                    console.error("Error historial:", err);
                    tbody.innerHTML = `
                        <tr>
                            <td colspan="4">Error al cargar datos</td>
                        </tr>
                    `;
                });
            }

function renderHistorialTabla(lista, tipo) {

    const tbody = document.getElementById("historialBody");
    tbody.innerHTML = "";

    if (!lista || lista.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4">Sin registros</td>
            </tr>
        `;
        return;
    }

    lista.forEach(function (item, index) {

        const tr = document.createElement("tr");
        
        tr.innerHTML = `
            <td>${item.responsable || "-"}</td>
            <td>${item.fecha || "-"}</td>
            <td>${item.hora || "-"}</td>
            <td>
                <button type="button" class="btn-small ks-btn-detalle" data-index="${index}" title="Ver detalle">
                    <i class="material-icons">visibility</i>
                </button>
            </td>
        `;

        tbody.appendChild(tr);
    });

    bindBotonesDetalle(lista, tipo);
}


    function bindBotonesDetalle(lista, tipo) {

        const botones = document.querySelectorAll(".ks-btn-detalle");

        botones.forEach(function (btn) {

            btn.addEventListener("click", function () {

                const index = this.getAttribute("data-index");
                const item = lista[index];

                mostrarDetalleHistorial(item, tipo);

            });

        });
    }

       function mostrarDetalleHistorial(item, tipo) {

    let mensaje = "";

    if (tipo === "4") {
        mensaje = `
            <b>Equipo:</b> ${item.detalle || "-"}
        `;
    }

    else if (tipo === "5") {
        mensaje = `
            <b>Equipo devuelto:</b> ${item.detalle || "-"}
        `;
    }

    else if (tipo === "B") {

        mensaje = `
            <b>Motivo:</b> ${item.motivo || "-"}<br>
            <b>Días bloqueado:</b> ${item.dias_bloqueado || 0}<br>
            <b>Días faltantes:</b> ${item.dias_faltantes || 0}<br>
            <b>Fecha desbloqueo:</b> ${item.fecha_desbloqueo_programada || "-"}<br>
            <b>Último equipo:</b> ${item.ultimo_equipo || "-"}<br>
            <b>Estado:</b> ${item.bloqueo_activo ? "ACTIVO" : "FINALIZADO"}
        `;
    }

    else if (tipo === "A") {

        mensaje = `
            <b>Fecha bloqueo:</b> ${item.fecha_bloqueo || "-"}<br>
            <b>Fecha programada:</b> ${item.fecha_desbloqueo_programada || "-"}<br>
            <b>Fecha desbloqueado:</b> ${item.fecha_desbloqueado || "-"}<br>
            <b>Motivo:</b> ${item.motivo || "-"}
        `;
    }

    // 🔥 Cerrar modal historial antes de abrir SweetAlert
    modalHistorial.close();

    setTimeout(function () {

        Swal.fire({
            title: "Detalle",
            html: mensaje,
            confirmButtonColor: "#0b2a5b"
        }).then(function () {

            // 🔥 Reabrir historial cuando cierre SweetAlert
            modalHistorial.open();

        });

    }, 250); // pequeño delay para que Materialize termine animación
}

});
