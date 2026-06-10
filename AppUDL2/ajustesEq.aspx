<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="ajustesEq.aspx.cs" Inherits="AppUDL2.ajustesEq" %>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">

    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>

    <title>Ajustes de Equipos</title>

    <link href="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/css/materialize.min.css" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
    <link href="css/navigation.css" rel="stylesheet"/>
    <link href="css/ajustesEq.css" rel="stylesheet" />

</head>

<body>

<form id="form1" runat="server">

<nav id="Nav_keroneSystems" class="ks-nav">
    <div class="nav-wrapper ks-nav-wrapper">
        <a href="#" data-target="ks-sidenav" class="sidenav-trigger ks-nav-trigger">
            <i class="material-icons">menu</i>
        </a>
        <a href="#!" class="brand-logo ks-nav-logo">
            <img src="assets/img/Logo.png" alt="Kerone Systems">
        </a>
    </div>
</nav>

<ul id="ks-sidenav" class="sidenav ks-sidenav">

    <li class="ks-user-view">
        <div class="ks-user-bg"></div>
        <a href="#user"><img id="ks-user-image" src="assets/img/Leo1.png" alt="Usuario"></a>
        <a href="#name"><span id="ks-user-name" class="ks-user-name">Usuario</span></a>
        <a href="#email"><span id="ks-user-email" class="ks-user-email">Correo no disponible</span></a>
        <input type="hidden" id="ks-id-admin">
    </li>

    <li><a href="menu.aspx" class="ks-sidenav-link"><i class="material-icons">home</i>Menú</a></li>
    <li><a href="agregarEq.aspx" class="ks-sidenav-link"><i class="material-icons">add_circle</i>Agregar equipos</a></li>
    <li><a href="prestamos.aspx" class="ks-sidenav-link"><i class="material-icons">laptop_mac</i>Préstamo</a></li>
    <li><a href="devoluciones.aspx" class="ks-sidenav-link"><i class="material-icons">qr_code_scanner</i>Devolución</a></li>
    <li><a href="ajustesEq.aspx" class="ks-sidenav-link"><i class="material-icons">build</i>Ajustes</a></li>
    <li><a href="EliminarEq.aspx" class="ks-sidenav-link"><i class="material-icons">delete</i>Eliminar equipo</a></li>
    <li><a href="analisis.aspx" class="ks-sidenav-link"><i class="material-icons">bar_chart</i>Análisis</a></li>
    <li><a href="alumnos.aspx" class="ks-sidenav-link"><i class="material-icons">person</i>Alumnos</a></li>

    <li class="divider"></li>
    <li><a href="#!" class="ks-sidenav-link" onclick="cerrarSesion()"><i class="material-icons">exit_to_app</i>Cerrar sesión</a></li>
</ul>

<div class="container" style="margin-top:30px;">

    <div class="row">
        <div class="col s12 center-align">
            <h4>Ajustes de Equipos</h4>
        </div>
    </div>

    <div class="row">
        <div class="input-field col s12 m6 offset-m3">
            <i class="material-icons prefix">search</i>
            <input id="filtroEquipos" type="text">
            <label for="filtroEquipos">Buscar equipo</label>
        </div>
    </div>

    <div class="row" id="contenedorEquipos" style="margin-top:20px;"></div>

</div>

</form>

<!-- ===================== MODAL AJUSTES EQUIPO ===================== -->
<!-- ===================== MODAL AJUSTES EQUIPO ===================== -->
<div id="kerone-modalAjustes" class="modal">

    <!-- HEADER -->
    <div class="modal-header">
        <h5>Detalles del Equipo</h5>
    </div>

    <!-- CONTENIDO -->
    <div class="modal-content">

        <!-- ================= VISTA INICIAL ================= -->
        <div id="vistaInicialEquipo">

            <div class="row ks-modal-row">

                <!-- ICONO -->
                <div class="col s12 m6 center-align">
                    <i id="iconoModalEquipo" class="material-icons large">desktop_mac</i>
                </div>

                <!-- FORM -->
                <div class="col s12 m6 ks-modal-form">

                    <div class="ks-field">
                        <strong>No de Serie:</strong>
                        <input type="text" id="noSerieEquipo" class="browser-default">
                    </div>

                    <div class="ks-field">
                        <strong>Modelo:</strong>
                        <input type="text" id="modeloEquipo" class="browser-default">
                    </div>

                    <div class="ks-field">
                        <strong>Status:</strong>
                        <select id="statusEquipo" class="browser-default">
                            <option value="5">Devuelta</option>
                            <option disabled value="4">Préstamo</option>
                            <option value="2">Baja</option>
                            <option value="1">Reparación</option>
                        </select>
                    </div>

                    <input type="hidden" id="noEquipoEquipo" data-id-equipo="">

                    <div class="ks-field">
                        <strong>Etiqueta:</strong>
                        <input type="text" id="etqEquipoEquipo" class="browser-default">
                    </div>

                    <div class="ks-botones">
                        <button class="btn-small green tooltipped"
                                data-tooltip="Actualizar"
                                onclick="actualizarInfoEquipo()">
                            <i class="material-icons">refresh</i>
                        </button>

                        <button class="btn-small blue tooltipped"
                                data-tooltip="Ver historial"
                                onclick="mostrarHistorialEquipo()">
                            <i class="material-icons">table_chart</i>
                        </button>
                    </div>

                </div>
            </div>
        </div>

        <!-- ================= VISTA HISTORIAL ================= -->
        <div id="vistaHistorialEquipo" style="display:none;">

            <!-- CONTROLES -->
            <div class="row ks-historial-header">

                <!-- VOLVER -->
                <div class="col s12 m3">
                    <button class="btn ks-btn-volver" onclick="volverVistaInicial()">
                        <i class="material-icons left">arrow_back</i>
                        Volver
                    </button>
                </div>

                <!-- FECHA INICIO -->
                <div class="col s6 m3">
                    <input type="date" id="fechaInicio">
                </div>

                <!-- FECHA FIN -->
                <div class="col s6 m3">
                    <input type="date" id="fechaFin">
                </div>

                <!-- BUSCAR -->
                <div class="col s12 m3">
                    <button class="btn ks-btn-buscar" onclick="buscarHistorialEquipo()">
                        <i class="material-icons">search</i>
                    </button>
                </div>

            </div>

            <!-- TABLA -->
            <div class="tabla-contenedor">
                <table class="striped">
                    <thead>
                        <tr>
                            <th>Titular</th>
                            <th>Matrícula</th>
                            <th>Fecha</th>
                            <th>Hora</th>
                            <th>Actividad</th>
                        </tr>
                    </thead>
                    <tbody id="tablaHistorialEquipo"></tbody>
                </table>
            </div>

        </div>

    </div>
</div>
<!-- ===================== FIN MODAL ===================== -->



<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/js/materialize.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
<script src="js/navigation.js"></script>
<script src="js/ajustesEq.js"></script>

<script>
$(document).ready(function () {
    $('.sidenav').sidenav();
    M.updateTextFields();
});
</script>

</body>
</html>
