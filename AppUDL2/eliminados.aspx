<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="eliminados.aspx.cs" Inherits="AppUDL2.eliminados" %>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">

<html xmlns="http://www.w3.org/1999/xhtml">
<head id="Head1" runat="server">
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>Eliminados</title>

    <link href="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/css/materialize.min.css" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
    <link href="css/navigation.css" rel="stylesheet"/>
    <link href="css/eliminados.css" rel="stylesheet"/>
</head>

<body>

    <nav id="Nav_keroneSystems" class="ks-nav">
        <div class="nav-wrapper ks-nav-wrapper">
            <a href="#" data-target="ks-sidenav" class="sidenav-trigger ks-nav-trigger">
                <i class="material-icons">menu</i>
            </a>
            <a href="#!" class="brand-logo ks-nav-logo">
                <img src="assets/img/Logo.png" alt="Kerone Systems" />
            </a>
        </div>
    </nav>

    <!-- SIDENAV -->
    <ul id="ks-sidenav" class="sidenav ks-sidenav">

        <li class="ks-user-view">
            <div class="ks-user-bg"></div>
            <a href="#user"><img id="ks-user-image" src="assets/img/Leo1.png" alt="Usuario" /></a>
            <a href="#name"><span id="ks-user-name" class="ks-user-name">Usuario</span></a>
            <a href="#email"><span id="ks-user-email" class="ks-user-email">Correo no disponible</span></a>
            <input type="hidden" id="ks-id-admin" />
        </li>

        <li><a href="menu.aspx" class="ks-sidenav-link"><i class="material-icons">home</i>Menú</a></li>
        <li><a href="agregarEq.aspx" class="ks-sidenav-link"><i class="material-icons">add_circle</i>Agregar equipos</a></li>
        <li><a href="prestamos.aspx" class="ks-sidenav-link"><i class="material-icons">laptop_mac</i>Préstamo</a></li>
        <li><a href="devoluciones.aspx" class="ks-sidenav-link"><i class="material-icons">qr_code_scanner</i>Devolución</a></li>
        <li><a href="ajustesEq.aspx" class="ks-sidenav-link"><i class="material-icons">build</i>Ajustes</a></li>
        <li><a href="eliminarEq.aspx" class="ks-sidenav-link"><i class="material-icons">delete</i>Eliminar equipo</a></li>
        <li><a href="analisis.aspx" class="ks-sidenav-link"><i class="material-icons">bar_chart</i>Análisis</a></li>
        <li><a href="alumnos.aspx" class="ks-sidenav-link"><i class="material-icons">person</i>Alumnos</a></li>

        <li class="divider"></li>
        <li>
            <a href="#!" class="ks-sidenav-link" onclick="cerrarSesion()">
                <i class="material-icons">exit_to_app</i>Cerrar sesión
            </a>
        </li>
    </ul>

    <form id="form1" runat="server">

        <!-- ===================== EQUIPOS ELIMINADOS ===================== -->
        <div class="container ks-eliminados-container">

            <!-- 🔍 BUSCADOR + BOTÓN ELIMINAR -->
            <div class="row ks-eliminados-header valign-wrapper">

                <!-- BUSCADOR -->
                <div class="input-field col s12 m6">
                    <i class="material-icons prefix">search</i>
                    <input id="ks-search-eliminados-eq" type="text" class="validate" />
                    <label for="ks-search-eliminados-eq">No. serie</label>
                </div>

                <!-- BOTÓN ELIMINAR -->
                <div class="col s12 m6 right-align ks-eliminados-btn-wrap">
                    <a href="EliminarEq.aspx" class="btn ks-btn-eliminar">
                        <i class="material-icons left">delete</i>
                        Eliminar
                    </a>
                </div>

            </div>

            <!-- 🧩 CONTENEDOR DE EQUIPOS ELIMINADOS -->
            <div class="ks-eliminados-lista" id="ks-eliminados-equipos">
                <!-- items dinámicos -->
            </div>

        </div>

        <!-- ===================== MODAL EQUIPO ELIMINADO ===================== -->
        <div id="modalEquipoEliminado" class="modal ks-modal-equipo-eliminado">

            <!-- HEADER -->
            <div class="ks-modal-eliminados-header">
                <img src="assets/img/Logo.png" class="ks-modal-logo" />
                <span class="ks-modal-title">Equipo eliminado</span>
                <img src="assets/img/Logo.png" class="ks-modal-logo" />
            </div>

            <!-- BODY -->
            <div class="ks-modal-eliminados-body">

                <div class="ks-modal-eliminados-icon-wrap">
                    <i id="modalEquipoEliminado_icono"
                       class="material-icons ks-modal-eliminados-icon">
                        desktop_mac
                    </i>
                </div>

                <div class="ks-modal-eliminados-info">
                    <p class="ks-modal-hidden">
                        <b>No. de Equipo:</b>
                        <span id="modalEquipoEliminado_noEquipo"></span>
                    </p>

                    <p><b>Modelo:</b> <span id="modalEquipoEliminado_modelo"></span></p>
                    <p><b>No. Serie:</b> <span id="modalEquipoEliminado_noSerie"></span></p>
                    <p><b>Status:</b> <span id="modalEquipoEliminado_status"></span></p>

                    <div class="ks-modal-fecha-hora">
                        <b>Fecha de Baja:</b>
                        <span id="modalEquipoEliminado_fechaBaja"></span>

                        <span class="ks-modal-separador">|</span>

                        <b>Hora:</b>
                        <span id="modalEquipoEliminado_horaBaja"></span>
                    </div>
                </div>

                <div class="ks-modal-eliminados-actions">
                    <a class="btn ks-btn-cerrar modal-close">
                        <i class="material-icons">close</i>
                    </a>
                </div>

            </div>
        </div>

    </form>

    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/js/materialize.min.js"></script>
    <script src="js/navigation.js"></script>
    <script src="js/eliminados.js"></script>
</body>
</html>
