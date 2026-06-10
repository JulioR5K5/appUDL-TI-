<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="prestamos.aspx.cs" Inherits="AppUDL2.prestamos" %>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">

    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>Prestamos</title>
        <!-- Materialize -->
    <link href="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/css/materialize.min.css" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />

    <!-- Navegación y módulo -->
    <link href="css/navigation.css" rel="stylesheet"/>
    <link href="css/prestamos.css" rel="stylesheet"/>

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

    

    <!-- ===================== EQUIPOS DISPONIBLES ===================== -->
        <div class="container ks-equipos-container">

            <div class="row">
                <div class="col s12">
                    <h5>Equipos Disponibles</h5>
                </div>
            </div>

            <!-- Buscador -->
            <div class="row">
                <div class="input-field col s12 m6">
                    <i class="material-icons prefix">search</i>
                    <input id="searchEquipos" type="text">
                    <label for="searchEquipos">Buscar equipos...</label>
                </div>
            </div>

            <!-- Contenedor dinámico -->
            <div class="row center-align" id="laptopsActivas">
                <!-- Aquí JS generará los iconos -->
            </div>

        </div>

        <!-- ===================== MODAL QR PRESTAMO ===================== -->
            <div id="modalQR" class="modal ks-modal-qr">

            <div class="modal-content center-align">

                <h5>Escanear o ingresar matrícula</h5>

                <!-- Canvas QR -->
                <canvas id="qr-canvas-k2"
                        style="width:100%;max-width:280px;border:2px solid #ccc;border-radius:10px;margin-top:10px;">
                </canvas>

                <!-- Input manual -->
                <div class="row" style="margin-top:20px;">
                <div class="input-field col s8">
                    <input id="qr-input" type="text" maxlength="6">
                    <label for="qr-input">Matrícula</label>
                </div>

                <div class="col s4" style="display:flex;align-items:center;">
                    <button id="qr-btn-prestamo"
                            type="button"
                            class="btn"
                            style="width:100%;background:var(--udl-azul);">
                    <i class="material-icons">search</i>
                    </button>
                </div>
                </div>

            </div>

            </div>


                <!-- ===================== MODAL PRESTAMO ===================== -->
               <section>
    <div id="modalPrestamo" class="modal">

        <!-- HEADER -->
        <div class="navbar orange center-align">
            <h4>Préstamo</h4>
        </div>

        <!-- CONTENIDO -->
        <div class="modal-content center-align">

            <img id="imagenAlumno" src="assets/img/Leo1.png" style="width:130px;border-radius:50%;margin-bottom:15px;">

            <p><b>¿Quieres prestar este equipo?</b></p>

            <p>
                <strong>No de equipo:</strong>
                <span id="etqEquipoModal"></span>
            </p>

            <p>
                <strong>Matrícula:</strong>
                <span id="matriculaModal"></span>
            </p>

            <p>
                <strong>Nombre:</strong>
                <span id="nombreModal"></span>
            </p>

            <p>
                <strong>Grupo:</strong>
                <span id="grupoModal"></span>
            </p>

            <!-- Hidden inputs -->
            <input type="hidden" id="inputNoEquipo">
            <input type="hidden" id="inputIdEquipoReal">
            <input type="hidden" id="inputIdAdmin">

        </div>

        <!-- FOOTER -->
        <div class="modal-footer center-align">
            <button type="button" id="RegistrarActividad" class="btn orange">
                <i class="material-icons">check</i>
            </button>

            <button type="button" class="modal-close btn red">
                <i class="material-icons">close</i>
            </button>
        </div>

    </div>
</section>


    <div>
    
    </div>

    </form>



<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/js/materialize.min.js"></script>
<script src="https://unpkg.com/jsqr/dist/jsQR.js"></script>
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>

<script src="js/navigation.js"></script>
<script src="js/prestamos.js"></script>

</body>
</html>
