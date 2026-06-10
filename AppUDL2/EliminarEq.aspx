<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="EliminarEq.aspx.cs" Inherits="AppUDL2.EliminarEq" %>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    
    <title>Eliminar Equipo </title>
        <link href="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/css/materialize.min.css" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
    <link href="css/navigation.css" rel="stylesheet"/>
    <link href="css/eliminarEq.css" rel="stylesheet"/>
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
    <!-- ===================== ELIMINAR EQUIPO ===================== -->
    <div class="container ks-eliminar-container">

       
        <!-- 🔍 BUSCADOR  -->
        <div class="row ks-eliminar-buscador valign-wrapper">

            <!-- BUSCADOR -->
            <div class="input-field col s12 m6">
                <i class="material-icons prefix">search</i>
                <input id="ks-search-eliminar-eq" type="text" class="validate">
                <label for="ks-search-eliminar-eq">Buscar equipos</label>
            </div>

            <!-- BOTÓN ELIMINADOS -->
            <div class="col s12 m6 right-align ks-eliminar-btn-wrap">
                <a href="eliminados.aspx" class="btn ks-btn-eliminados">
                    <i class="material-icons left">delete</i>
                    Eliminados
                </a>
            </div>

        </div>


        <!-- 🧩 CONTENEDOR DE TARJETAS -->
        <div class="row center-align ks-eliminar-lista" id="ks-eliminar-equipos">
            <!-- Cards dinámicas (solo diseño por ahora) -->
        </div>

    </div>


    <!-- ===================== MODAL ELIMINAR EQUIPO ===================== -->
                <div id="modalEliminarEquipo" class="modal ks-modal-eliminar">

                    <!-- HEADER -->
                    <div class="ks-modal-eliminar-header">
                        <img src="assets/img/Logo.png" class="ks-modal-logo" />
                        <span class="ks-modal-title">Eliminar equipo</span>
                        <img src="assets/img/Logo.png" class="ks-modal-logo" />
                    </div>

                    <!-- BODY -->
                    <div class="ks-modal-eliminar-body">

                        <i id="modalEliminarEquipo_icono"
                        class="material-icons ks-modal-eliminar-icon">
                            desktop_mac
                        </i>

                        <p class="ks-modal-eliminar-text">
                            ¿Seguro que quieres eliminar el equipo?
                        </p>

                        <!-- NO_EQUIPO (INTERNO) -->
                        <p class="ks-modal-eliminar-hidden">
                            <b>No. interno:</b>
                            <span id="modalEliminarEquipo_noEquipo"></span>
                        </p>

                        <!-- ETIQUETA -->
                        <p class="ks-modal-eliminar-etq">
                            <b>No. de equipo:</b>
                            <span id="modalEliminarEquipo_etq"></span>
                        </p>

                        <!-- BOTONES -->
                        <div class="ks-modal-eliminar-actions">
                            
                            <a class="btn ks-btn-confirmar"
                            onclick="confirmarEliminacion()">
                                <i class="material-icons">check</i>
                            </a>

                            
                            <a class="btn ks-btn-cancelar"
                            onclick="cerrarModal()">
                                <i class="material-icons">close</i>
                            </a>


                        </div>

                    </div>
                </div>



</form>



<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/js/materialize.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
<script src="js/navigation.js"></script>
<script src="js/eliminarEq.js"></script>

</body>
</html>
