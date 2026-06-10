<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="devoluciones.aspx.cs" Inherits="AppUDL2.devoluciones" %>

<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">

    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>

    <title>Devoluciones</title>

    <!-- Materialize -->
    <link href="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/css/materialize.min.css" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />

    <!-- Navegación y módulo -->
    <link href="css/navigation.css" rel="stylesheet"/>
    <link href="css/devolucion.css" rel="stylesheet"/>

</head>
<body>

<form id="form1" runat="server">

    <!-- ===================== NAV ===================== -->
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

    <!-- ===================== SIDENAV ===================== -->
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

    <!-- ===================== CONTENIDO ===================== -->
    <div class="container">

<!-- ===================== ALUMNOS CON EQUIPOS ===================== -->
<div class="row">
    <div class="col s12 center-align">
        <b><h5>Alumnos con Equipos Asignados</h5></b>
<br><br>
        <!-- Buscador + botón QR -->
        <div class="row" style="display:flex; align-items:center;">

            <!-- Input buscador -->
            <div class="input-field col s10 m6">
                <i class="material-icons prefix">search</i>
                <input id="searchAlumnos" type="text">
                <label for="searchAlumnos">Buscar alumnos...</label>
            </div>

            <!-- BOTÓN NUEVO QR (TAB COMBINADO) -->
            <div class="col s2 m1" style="display:flex; justify-content:center; align-items:center;">
                <button id="btnQRTab"
                        class="btn-floating indigo darken-4 waves-effect waves-light btn-qr-tab">
                    <i class="material-icons">qr_code</i>
                </button>
            </div>

        </div>

        <!-- TEMPLATE OCULTO -->
        <!-- (todo lo demás se queda igual) -->


                <!-- TEMPLATE OCULTO -->
                <div style="display:none;">
                    <div class="col s6 m3 l4 xl4 card-alumno-template">
                        <div class="laptop-frame">
                            <img src="assets/img/LapImg.png" class="laptop-background">
                            <div class="pantalla-laptop">
                                <div class="card z-depth-3 tarjeta-devolucion" style="border-radius:20px; overflow:hidden; cursor:pointer;">
                                    <div class="card-image">
                                        <img id="imgAlumno" src="assets/img/Leo1.png" style="object-fit:cover;">
                                        <span id="fechaAlumno" class="btn btn-small white-text">Fecha</span>
                                        <span id="horaAlumno" class="btn btn-small white-text">Hora</span>

                                        <span class="card-title" style="position:absolute; bottom:-20px; right:10px;">
                                            <a class="btn-floating black">
                                                <span id="noEquipo" style="display:none;"></span>
                                                <span id="etqEquipo" style="font-size:19px; font-weight:bold; color:white;"></span>
                                            </a>
                                        </span>
                                    </div>

                                    <div class="card-content" style="background:#000; color:#fff;">
                                        <p id="nombreAlumno" style="font-weight:bold;"></p>
                                        <p id="matriculaAlumno"></p>
                                        <p id="grupoAlumno"></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- CONTENEDOR -->
                <div class="row" id="cardsAlumnos"></div>
            </div>
        </div>
    </div>

    <!-- ===================== MODAL QR CARD ===================== -->
    <div id="modalQRDevolucion" class="modal" style="max-width:400px; border-radius:15px;">
        <div class="modal-content center-align">
            <canvas id="qr-canvas-devolucion"></canvas>
            <p id="etqEquipoQR"></p>
            <span id="noEquipoQR" style="display:none;"></span>

            <div class="row">
                <div class="input-field col s8">
                    <input id="qr-input-devolucion" type="text" maxlength="10">
                    <label for="qr-input-devolucion">Matrícula</label>
                </div>
                <div class="col s4">
                    <button id="qr-btn-devolucion" class="btn">
                        <i class="material-icons">search</i>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- ===================== MODAL QR TAB ===================== -->
    <div id="modalQRTab" class="modal" style="max-width:400px; border-radius:15px;">
        <div class="modal-content center-align">
            <canvas id="qr-canvas-tab"></canvas>

            <div class="row">
                <div class="input-field col s8">
                    <input id="qr-input-tab" type="text" maxlength="10">
                    <label for="qr-input-tab">Matrícula</label>
                </div>
                <div class="col s4">
                    <button id="qr-btn-tab" class="btn black">
                        <i class="material-icons">search</i>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- ===================== MODAL CONFIRMAR DEVOLUCIÓN ===================== -->
    <section>
        <div id="modalDevolucion" class="modal">
            <div class="navbar green center-align">
                <h4>Devolución</h4>
            </div>

            <div class="modal-content center-align">
                <img id="imagenAlumnoDevolucion" style="width:130px;">
                <p><b>¿Quieres devolver el equipo?</b></p>

                <p><strong>No equipo:</strong> <span id="etqEquipoModalDevolucion"></span></p>
                <p><strong>Matrícula:</strong> <span id="matriculaModalDevolucion"></span></p>
                <p><strong>Nombre:</strong> <span id="nombreModalDevolucion"></span></p>
                <p><strong>Grupo:</strong> <span id="grupoModalDevolucion"></span></p>

                <input type="hidden" id="inputNoEquipoDevolucion">
                <input type="hidden" id="inputIdAdminDevolucion">
                <input type="hidden" id="inputIdAlumnoDevolucion">
            </div>

            <div class="modal-footer center-align">
                <button id="RegistrarDevolucion" class="btn green"><i class="material-icons">check</i></button>
                <button id="CancelarDevolucion" class="btn red"><i class="material-icons">close</i></button>
            </div>
        </div>
    </section>

</form>

<!-- ===================== SCRIPTS ===================== -->
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/js/materialize.min.js"></script>
<script src="https://unpkg.com/jsqr/dist/jsQR.js"></script>
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>

<script src="js/navigation.js"></script>
<script src="js/devolucion.js"></script>

</body>
</html>
