
let videoK9 = document.createElement("video");
let scanningK9 = false;
let canvasK9 = null;
let contextK9 = null;


let videoK4 = document.createElement("video");
let scanningK4 = false;
let canvasK4 = null;
let contextK4 = null;


let matriculaTemporalSeleccionada = null;

/* ============================================================
   🔥 VALIDACIÓN MATRÍCULA (6 DÍGITOS)
   ============================================================ */
function esMatriculaValida(m) {
    return /^[0-9]{6}$/.test(m);
}

/* ============================================================
   🔥 DOMContentLoaded
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

    const modalDevolucion = document.getElementById("modalDevolucion");

    if (modalDevolucion) {
        M.Modal.init(modalDevolucion, {
            dismissible: false
        });
    }


    const modalQR = document.getElementById("modalQRTab");

    if (modalQR) {
        M.Modal.init(modalQR, {
            dismissible: true,
            onCloseEnd: function () {
                cerrarCamaraK9(true);
            }
        });
    }

    // ============================================================
    // 🔥 DISPARADOR EN v2 (BOTÓN QR)
    // ============================================================
    const btnQRTab = document.getElementById("btnQRTab");
    if (btnQRTab && modalQR) {
        btnQRTab.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();

            const instance = M.Modal.getInstance(modalQR);
            instance.open();

            setTimeout(() => {
                iniciarEscanerQRK9();
            }, 150);

            return false;
        });
    }

    /* ============================================================
       🔥 BÚSQUEDA MANUAL
       ============================================================ */
    const btnBuscarMatriculaTab = document.getElementById("qr-btn-tab");

    if (btnBuscarMatriculaTab) {
        btnBuscarMatriculaTab.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();

            const input = document.getElementById("qr-input-tab");
            const matricula = (input ? input.value : "").trim();

            if (!matricula) {
                Swal.fire("⚠️ Campo vacío", "Ingresa una matrícula primero.", "warning");
                return false;
            }

            if (!esMatriculaValida(matricula)) {
                Swal.fire("❌ Alto", "Esto no es una matrícula válida de 6 dígitos.", "error");
                return false;
            }

            fetch("devoluciones.aspx/devolucionPorTabsMuestraModal", {
                method: "POST",
                headers: { "Content-Type": "application/json; charset=utf-8" },
                body: JSON.stringify({ matricula })
            })
            .then(r => r.json())
            .then(data => {
                let res = data.d;
                if (typeof res === "string") res = JSON.parse(res);

                if (res.error) {
                    Swal.fire("❌ Error", res.error, "error");
                    return;
                }

                llenarModal(res);
            });

            return false;
        });
    }



const inputSearch = document.getElementById("searchAlumnos");

if (inputSearch) {
    inputSearch.addEventListener("input", function () {
        filtrarCardsAlumnos(this.value);
    });
}



const btnRegistrar = document.getElementById("RegistrarDevolucion");

    if (btnRegistrar) {
        btnRegistrar.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();

            const idAdmin  = document.getElementById("inputIdAdminDevolucion").value;
            const idAlumno = document.getElementById("inputIdAlumnoDevolucion").value;
            const idEquipo = document.getElementById("inputNoEquipoDevolucion").value;

            if (!idAdmin || !idAlumno || !idEquipo) {
                Swal.fire("❌ Error", "Faltan datos para registrar la devolución.", "error");
                return;
            }

            fetch("devoluciones.aspx/IngresarRegistroDevolucion", {
                method: "POST",
                headers: { "Content-Type": "application/json; charset=utf-8" },
                body: JSON.stringify({
                    idAdmin,
                    idAlumno,
                    idEquipo
                })
            })
            .then(r => r.json())
            .then(data => {
                let res = data.d;
                if (typeof res === "string") res = JSON.parse(res);

                if (res.error) {
                    Swal.fire("❌ Error", res.error, "error");
                    return;
                }

                Swal.fire("✅", "Registro exitoso.", "success");

                // 🔹 Cerrar modal verde
                const modalDev = document.getElementById("modalDevolucion");
                const instDev = M.Modal.getInstance(modalDev);
                if (instDev) instDev.close();

                // 🔹 Cerrar ambos modales QR (por si acaso)
                const modalQRTab = document.getElementById("modalQRTab");
                const instQRTab = M.Modal.getInstance(modalQRTab);
                if (instQRTab) instQRTab.close();

                const modalQRDev = document.getElementById("modalQRDevolucion");
                const instQRDev = M.Modal.getInstance(modalQRDev);
                if (instQRDev) instQRDev.close();

                // 🔹 Apagar cámaras
                cerrarCamaraK9(true);
                cerrarCamaraK4(true);

                // 🔹 Limpiar inputs
                const inputTab = document.getElementById("qr-input-tab");
                if (inputTab) inputTab.value = "";

                const inputDev = document.getElementById("qr-input-devolucion");
                if (inputDev) inputDev.value = "";

                // 🔹 Reset internos
                document.getElementById("inputIdAdminDevolucion").value = "";
                document.getElementById("inputIdAlumnoDevolucion").value = "";
                document.getElementById("inputNoEquipoDevolucion").value = "";
                matriculaTemporalSeleccionada = null;

                // 🔥🔥🔥 AQUÍ ESTÁ LO QUE FALTABA 🔥🔥🔥
                cargarAlumnosConEquiposAsignados();


            });
        });
    }

        const modalQRDevolucion = document.getElementById("modalQRDevolucion");

        if (modalQRDevolucion) {
            M.Modal.init(modalQRDevolucion, {
                dismissible: true,
                onCloseEnd: function () {
                    cerrarCamaraK4(true);
                    matriculaTemporalSeleccionada = null;
                }
            });
        }

        const btnBuscarMatriculaDevolucion = document.getElementById("qr-btn-devolucion");

if (btnBuscarMatriculaDevolucion) {
    btnBuscarMatriculaDevolucion.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();

        const input = document.getElementById("qr-input-devolucion");
        const matricula = input ? input.value.trim() : "";

        if (!matricula) {
            Swal.fire("⚠️ Campo vacío", "Ingresa una matrícula primero.", "warning");
            return;
        }

        if (!esMatriculaValida(matricula)) {
            Swal.fire("❌ Alto", "Esto no es una matrícula válida de 6 dígitos.", "error");
            return;
        }

        if (!matriculaTemporalSeleccionada) {
            Swal.fire("❌ Error", "No seleccionaste ninguna carta.", "error");
            return;
        }

        if (matricula !== matriculaTemporalSeleccionada) {
            Swal.fire(
                "❌ Matrícula incorrecta",
                "La matrícula no coincide con la carta seleccionada.",
                "error"
            );
            return;
        }

        fetch("devoluciones.aspx/ObtenerDatosCompletosPorMatricula", {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({ matricula })
        })
        .then(r => r.json())
        .then(data => {
            let res = data.d;
            if (typeof res === "string") res = JSON.parse(res);

            if (res.error) {
                Swal.fire("❌ Error", res.error, "error");
                return;
            }

            // 🔹 cerrar modal QR de cards
            const modalQR = document.getElementById("modalQRDevolucion");
            const instQR = M.Modal.getInstance(modalQR);
            if (instQR) instQR.close();

            cerrarCamaraK4(true);

            // 🔹 abrir modal verde
            llenarModal(res);
        });
    });
}


cargarAlumnosConEquiposAsignados() 


});

/* ============================================================
   🔥 ESCÁNER QR
   ============================================================ */
function iniciarEscanerQRK9() {
    canvasK9 = document.getElementById("qr-canvas-tab");
    if (!canvasK9) return;

    contextK9 = canvasK9.getContext("2d", { willReadFrequently: true });

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        cerrarCamaraK9(true);
        return;
    }

    navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
        .then(stream => {
            scanningK9 = true;
            canvasK9.hidden = false;
            videoK9.srcObject = stream;
            videoK9.setAttribute("playsinline", true);
            videoK9.play();
            requestAnimationFrame(scanK9);
        })
        .catch(() => {
            cerrarCamaraK9(true);
        });
}


function iniciarEscanerQRK4() {
    canvasK4 = document.getElementById("qr-canvas-devolucion");
    if (!canvasK4) return;

    contextK4 = canvasK4.getContext("2d", { willReadFrequently: true });

    navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
        .then(stream => {
            scanningK4 = true;
            canvasK4.hidden = false;
            videoK4.srcObject = stream;
            videoK4.setAttribute("playsinline", true);
            videoK4.play();
            requestAnimationFrame(scanK4);
        })
        .catch(() => {
            cerrarCamaraK4(true);
        });
}

function scanK4() {
    if (!scanningK4) return;

    if (videoK4.readyState === videoK4.HAVE_ENOUGH_DATA) {

        canvasK4.height = videoK4.videoHeight;
        canvasK4.width = videoK4.videoWidth;

        contextK4.drawImage(videoK4, 0, 0, canvasK4.width, canvasK4.height);

        const imageData = contextK4.getImageData(0, 0, canvasK4.width, canvasK4.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (code && code.data) {

            scanningK4 = false;
            if (videoK4.srcObject) {
                videoK4.srcObject.getTracks().forEach(t => t.stop());
            }

            const matricula = code.data.trim();

            if (!esMatriculaValida(matricula)) {
                Swal.fire("❌ Alto", "Esto no es una matrícula válida.", "error");
                return;
            }

            if (!matriculaTemporalSeleccionada) {
                Swal.fire("❌ Error", "No seleccionaste ninguna carta.", "error");
                return;
            }

            if (matricula !== matriculaTemporalSeleccionada) {
                Swal.fire(
                    "❌ Matrícula incorrecta",
                    "La matrícula no coincide con la carta seleccionada.",
                    "error"
                );
                return;
            }

            fetch("devoluciones.aspx/ObtenerDatosCompletosPorMatricula", {
                method: "POST",
                headers: { "Content-Type": "application/json; charset=utf-8" },
                body: JSON.stringify({ matricula })
            })
            .then(r => r.json())
            .then(data => {
                let res = data.d;
                if (typeof res === "string") res = JSON.parse(res);

                if (res.error) {
                    Swal.fire("❌ Error", res.error, "error");
                    return;
                }

                M.Modal.getInstance(
                    document.getElementById("modalQRDevolucion")
                ).close();

                llenarModal(res);
            });

            return;
        }
    }

    requestAnimationFrame(scanK4);
}



function scanK9() {
    if (!scanningK9) return;

    if (videoK9.readyState === videoK9.HAVE_ENOUGH_DATA) {

        canvasK9.height = videoK9.videoHeight;
        canvasK9.width = videoK9.videoWidth;

        contextK9.drawImage(videoK9, 0, 0, canvasK9.width, canvasK9.height);

        const imageData = contextK9.getImageData(0, 0, canvasK9.width, canvasK9.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (code && code.data) {

            scanningK9 = false;

            if (videoK9.srcObject) {
                videoK9.srcObject.getTracks().forEach(track => track.stop());
            }

            const matricula = code.data.trim();

            if (!esMatriculaValida(matricula)) {
                Swal.fire("❌ Alto", "El QR no contiene una matrícula válida.", "error");
                return;
            }

            fetch("devoluciones.aspx/devolucionPorTabsMuestraModal", {
                method: "POST",
                headers: { "Content-Type": "application/json; charset=utf-8" },
                body: JSON.stringify({ matricula })
            })
            .then(r => r.json())
            .then(data => {

                let res = data.d;
                if (typeof res === "string") res = JSON.parse(res);

                if (res.error) {
                    Swal.fire("❌ Error", res.error, "error");
                    return;
                }

                // 🔥 CERRAR MODAL TAB
                const modalTab = document.getElementById("modalQRTab");
                const instTab = M.Modal.getInstance(modalTab);
                if (instTab) instTab.close();

                cerrarCamaraK9(true);

                // 🔥 LLENAR Y ABRIR MODAL VERDE
                llenarModal(res);
            });

            return;
        }
    }

    requestAnimationFrame(scanK9);
}


function cerrarCamaraK9(ocultarCanvas) {
    if (videoK9.srcObject)
        videoK9.srcObject.getTracks().forEach(track => track.stop());
    scanningK9 = false;

    if (ocultarCanvas && canvasK9) canvasK9.hidden = true;
}



function cerrarCamaraK4(ocultarCanvas) {
    if (videoK4.srcObject)
        videoK4.srcObject.getTracks().forEach(t => t.stop());

    scanningK4 = false;
    if (ocultarCanvas && canvasK4) canvasK4.hidden = true;
}

/* ============================================================
   🔥 CARGAR ALUMNOS CON EQUIPOS ASIGNADOS (CARDS)  ==> K4
   ============================================================ */
function cargarAlumnosConEquiposAsignados() {

    const contenedor = document.getElementById("cardsAlumnos");
    const template = document.querySelector(".card-alumno-template");

    if (!contenedor || !template) return;

    fetch("devoluciones.aspx/AlumnosConEquiposAsignados", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" }
    })
    .then(r => r.json())
    .then(data => {

        contenedor.innerHTML = "";

        let lista = data.d;
        if (typeof lista === "string") lista = JSON.parse(lista);

        lista.forEach(a => {

            const card = template.cloneNode(true);
            card.style.display = "block";
            card.classList.remove("card-alumno-template");

            card.querySelector("#imgAlumno").src = a.imagen || "assets/img/Leo1.png";

                    // ===== FECHA: AAAA/MM/DD  →  DD/MM/AA =====
                    if (a.fecha_Prestamo) {
                        const f = a.fecha_Prestamo.replace(/-/g, "/").split("/");
                        card.querySelector("#fechaAlumno").textContent =
                            f[2] + "/" + f[1] + "/" + f[0].slice(2);
                    } else {
                        card.querySelector("#fechaAlumno").textContent = "";
                    }

                    // ===== HORA: HH:MM:SS  →  HH:MM =====
                    if (a.horaPrestamo) {
                        card.querySelector("#horaAlumno").textContent =
                            a.horaPrestamo.substring(0, 5);
                    } else {
                        card.querySelector("#horaAlumno").textContent = "";
                    }

            card.querySelector("#etqEquipo").textContent = a.etq_equipo || "";
            card.querySelector("#nombreAlumno").textContent = a.nombre || "";
            card.querySelector("#matriculaAlumno").textContent = a.matricula || "";
            card.querySelector("#grupoAlumno").textContent = a.grupo || "";

            // =========================
            // CLICK CARD  ==> MODAL K4
            // =========================
            card.addEventListener("click", () => {

                matriculaTemporalSeleccionada = a.matricula;

                const modalQR = document.getElementById("modalQRDevolucion");
                const instQR = M.Modal.getInstance(modalQR);
                if (instQR) instQR.open();

                // ✅ limpiar input correcto (del modal de cards)
                const input = document.getElementById("qr-input-devolucion");
                if (input) input.value = "";

                // ✅ iniciar escáner correcto (K4)
                setTimeout(() => {
                    iniciarEscanerQRK4();
                }, 150);
            });

            contenedor.appendChild(card);
        });
    });
}


function filtrarCardsAlumnos(texto) {

    const contenedor = document.getElementById("cardsAlumnos");
    if (!contenedor) return;

    const q = (texto || "").trim().toLowerCase();

    // si está vacío, mostrar todo
    if (!q) {
        Array.from(contenedor.children).forEach(card => {
            card.style.display = "";
        });
        return;
    }

    Array.from(contenedor.children).forEach(card => {

        const nombreEl = card.querySelector("#nombreAlumno");
        const matriculaEl = card.querySelector("#matriculaAlumno");

        const nombre = (nombreEl ? nombreEl.textContent : "").toLowerCase();
        const matricula = (matriculaEl ? matriculaEl.textContent : "").toLowerCase();

        const match = nombre.includes(q) || matricula.includes(q);

        card.style.display = match ? "" : "none";
    });
}



/* ============================================================
   🔥 LLENAR MODAL CON DATOS
   ============================================================ */
function llenarModal(res) {

console.log("ADMIN:", res.id_admin);
console.log("ALUMNO:", res.id_alumno);
console.log("EQUIPO:", res.id_equipo);

    document.getElementById("inputIdAdminDevolucion").value =
        res.id_admin != null ? res.id_admin : "";

    document.getElementById("imagenAlumnoDevolucion").src =
        res.imagen && res.imagen !== "" ? res.imagen : "assets/img/Leo1.png";

    document.getElementById("matriculaModalDevolucion").textContent =
        res.matricula != null ? res.matricula : "N/A";

    document.getElementById("nombreModalDevolucion").textContent =
        res.nombre != null ? res.nombre : "N/A";

    document.getElementById("grupoModalDevolucion").textContent =
        res.grupo != null ? res.grupo : "N/A";

    document.getElementById("inputIdAlumnoDevolucion").value =
        res.id_alumno != null ? res.id_alumno : "";

    document.getElementById("etqEquipoModalDevolucion").textContent =
        res.etq_equipo != null ? res.etq_equipo : "N/A";

    document.getElementById("inputNoEquipoDevolucion").value =
        res.id_equipo != null ? res.id_equipo : "";

    M.Modal.getInstance(
        document.getElementById("modalDevolucion")
    ).open();
}
