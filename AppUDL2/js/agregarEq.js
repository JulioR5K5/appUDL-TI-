document.addEventListener('DOMContentLoaded', function () {

    // 🔥 Cargar datos iniciales
    cargarSiguienteNoEquipo();
    cargarOpcionesStatus();

    const inputEtq = document.getElementById('etq_equipo');

    // 🔒 VALIDACIÓN EN VIVO: SOLO NÚMEROS
    inputEtq.addEventListener('input', function () {
        if (!/^\d*$/.test(this.value)) {
            this.classList.add('invalid');
            this.classList.remove('valid');
        } else {
            this.classList.remove('invalid');
            this.classList.add('valid');
        }
    });

    // 🔥 Botón GUARDAR
    const botonAgregar = document.querySelector('.btn.black');

    if (!botonAgregar) return;

    botonAgregar.addEventListener('click', function () {

        const no_equipo = document.getElementById('no_equipo_label').dataset.valor;
        const etq_equipo = inputEtq.value.trim();
        const modelo = document.getElementById('modelo').value.trim();
        const no_serie = document.getElementById('no_serie').value.trim();
        const status = document.getElementById('status').value;

        // ❌ VALIDACIÓN: SOLO NÚMEROS
        if (!/^\d+$/.test(etq_equipo)) {
            Swal.fire({
                icon: 'warning',
                title: 'Etiqueta inválida',
                text: 'El No. de equipo debe contener solo números.'
            });
            inputEtq.classList.add('invalid');
            return;
        }

        // ❌ VALIDACIÓN CAMPOS
        if (!no_equipo || !modelo || !no_serie || !status) {
            Swal.fire({
                icon: 'warning',
                title: 'Campos incompletos',
                text: 'Por favor completa todos los campos.'
            });
            return;
        }

        // 🔥 REGISTRO
        fetch('agregarEq.aspx/RegistrarNuevoEquipo', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
            body: JSON.stringify({
                no_equipo,
                etq_equipo,
                modelo,
                no_serie,
                id_status: status
            })
        })
        .then(r => r.json())
        .then(data => {

            const res = JSON.parse(data.d);

            // ❌ ERRORES QUE BLOQUEAN
            if (!res.success) {

                if (res.error === "no_equipo_repetido") {
                    Swal.fire('Error', 'Número de equipo repetido', 'error');
                    return;
                }

                if (res.error === "no_serie_repetido") {
                    Swal.fire('Error', 'Número de serie repetido', 'error');
                    return;
                }

                Swal.fire('Error', res.error || 'Error inesperado', 'error');
                return;
            }

            // ⚠️ WARNING: ETIQUETA REPETIDA
            if (res.warning === "Etiqueta repetida") {

                Swal.fire({
                    icon: 'info',
                    title: 'Etiqueta repetida',
                    text: 'La etiqueta ya existía, pero el equipo se registró.',
                    confirmButtonText: 'Entendido'
                }).then(finalizarRegistro);

                return; // 🔥 CORTA AQUÍ
            }

            // ✅ SUCCESS NORMAL
            finalizarRegistro();
        })
        .catch(() => {
            Swal.fire('Error', 'Error al registrar equipo', 'error');
        });
    });

    function finalizarRegistro() {

        Swal.fire({
            icon: 'success',
            title: 'Registro exitoso',
            text: 'El equipo se registró correctamente.',
            timer: 2000,
            showConfirmButton: false
        });

        limpiarFormulario();

        try { cargarEquipos(); } catch {}
        try { cargarIconosEquiposConfiguracion(); } catch {}
        try { cargarEqParaEliminacion(); } catch {}
        try { actualizarGrafica(); } catch {}

        setTimeout(() => {
            window.location.href = 'menu.aspx';
        }, 2000);
    }

    // 🔥 CANCELAR
    const btnCancelar = document.querySelector('.btn.red');
    if (btnCancelar) {
        btnCancelar.addEventListener('click', () => {
            limpiarFormulario();
            window.location.href = 'menu.aspx';
        });
    }
});

// ================= FUNCIONES =================

function limpiarFormulario() {
    document.getElementById('no_equipo_label').innerText = '--';
    document.getElementById('no_equipo_label').dataset.valor = '';
    document.getElementById('etq_equipo').value = '';
    document.getElementById('etq_equipo').classList.remove('valid', 'invalid');
    document.getElementById('modelo').value = '';
    document.getElementById('no_serie').value = '';
    document.getElementById('status').selectedIndex = 0;
    M.updateTextFields();
    $('select').formSelect();
}


// ================= STATUS =================

function cargarOpcionesStatus() {
    $('#status').html('<option value="" disabled selected>Cargando opciones...</option>');

    $.ajax({
        type: "POST",
        url: "agregarEq.aspx/MuestraOpcionesStatus",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (response) {
            const opciones = JSON.parse(response.d);
            const select = $('#status');

            select.empty().append('<option value="" disabled selected>Selecciona un status</option>');

            $.each(opciones, function (index, opcion) {
                let texto = opcion.name;
                if (texto === "Alta") texto = "alta-disponible";
                if (texto === "Reparacion") texto = "alta-reparacion";
                select.append(
                    $('<option></option>').attr('value', opcion.id).text(texto)
                );
            });

            $('select').formSelect();
        },
        error: function () {
            $('#status').html('<option value="" disabled selected>Error al cargar opciones</option>');
        }
    });
}

// ================= NO EQUIPO =================

function cargarSiguienteNoEquipo() {
    fetch('agregarEq.aspx/ObtenerSiguienteNoEquipo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: '{}'
    })
    .then(r => r.json())
    .then(r => {
        const res = JSON.parse(r.d);
        if (res.success) {
            document.getElementById('no_equipo_label').innerText = res.no_equipo;
            document.getElementById('no_equipo_label').dataset.valor = res.no_equipo;
        }
    })
    .catch(err => console.error(err));
}
