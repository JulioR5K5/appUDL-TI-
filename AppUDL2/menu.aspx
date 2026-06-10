<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="menu.aspx.cs" Inherits="AppUDL2.menu" %>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Menú</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/css/materialize.min.css">
    <link rel="stylesheet" href="css/menu.css">
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/js/materialize.min.js"></script>
    <link rel="stylesheet" href="css/navigation.css">
</head>

<body>

<!-- ===================== NAV KERONE SYSTEMS ===================== -->
<nav id="Nav_keroneSystems" class="ks-nav">
    <div class="nav-wrapper ks-nav-wrapper">

        <!-- 🍔 SIDENAV TRIGGER (SIEMPRE ACTIVO) -->
        <a href="#" data-target="ks-sidenav" class="sidenav-trigger ks-nav-trigger">
            <i class="material-icons">menu</i>
        </a>

        <!-- 🏷️ LOGO CENTRAL -->
        <a href="#!" class="brand-logo ks-nav-logo">
            <img src="assets/img/Logo.png" alt="Kerone Systems">
        </a>

    </div>
</nav>

<!-- ===================== SIDENAV KERONE SYSTEMS ===================== -->
<!-- ===================== SIDENAV KERONE SYSTEMS ===================== -->
<ul id="ks-sidenav" class="sidenav ks-sidenav">

    <!-- ===== USUARIO ===== -->
    <li class="ks-user-view">
        <div class="ks-user-bg"></div>

        <a href="#user">
            <img id="ks-user-image" src="assets/img/Leo1.png" alt="Usuario">
        </a>

        <a href="#name">
            <span id="ks-user-name" class="ks-user-name">Usuario</span>
        </a>

        <a href="#email">
            <span id="ks-user-email" class="ks-user-email">Correo no disponible</span>
        </a>

        <input type="hidden" id="ks-id-admin">
    </li>

    <!-- ===== OPCIONES ===== -->


        <!-- ===== OPCIÓN MENÚ ===== -->
    <li>
        <a href="menu.aspx" class="ks-sidenav-link">
            <i class="material-icons">home</i>
            Menú
        </a>
    </li>



    <li>
        <a href="agregarEq.aspx" class="ks-sidenav-link">
            <i class="material-icons">add_circle</i>
            Agregar equipos
        </a>
    </li>

    <li>
        <a href="prestamos.aspx" class="ks-sidenav-link">
            <i class="material-icons">laptop_mac</i>
            Préstamo
        </a>
    </li>

    <li>
        <a href="devoluciones.aspx" class="ks-sidenav-link">
            <i class="material-icons">qr_code_scanner</i>
            Devolución
        </a>
    </li>

    <li>
        <a href="ajustesEq.aspx" class="ks-sidenav-link" >
            <i class="material-icons">build</i>
            Ajustes
        </a>
    </li>

    <li>
        <a href="EliminarEq.aspx" class="ks-sidenav-link">
            <i class="material-icons">delete</i>
            Eliminar equipo
        </a>
    </li>

    <li>
        <a href="analisis.aspx" class="ks-sidenav-link">
            <i class="material-icons">bar_chart</i>
            Análisis
        </a>
    </li>

    <li>
        <a href="alumnos.aspx" class="ks-sidenav-link">
            <i class="material-icons">person</i>
            Alumnos
        </a>
    </li>

    <!-- ===== CERRAR SESIÓN ===== -->
    <li class="divider"></li>

    <li>
        <a href="#!" class="ks-sidenav-link" onclick="cerrarSesion()">
            <i class="material-icons">exit_to_app</i>
            Cerrar sesión
        </a>
    </li>

</ul>

<!-- ===================== MENU ===================== -->
<div class="container menu-container">
    <div class="row">

        <!-- Agregar equipos -->
        <div class="col s6 m6 l3">
            <div class="card menu-btn z-depth-2"
                style="cursor:pointer;"
                onclick="irAgregarEquipo()">
                <i class="material-icons menu-icon">add_circle</i>
                <span class="menu-text">Agregar equipos</span>
            </div>
        </div>


        <!-- Préstamo -->
        <div class="col s6 m6 l3">
            
                <div class="card menu-btn z-depth-2"
                style="cursor:pointer;"
                onclick="irPrestamos()">
                    <i class="material-icons menu-icon">laptop_mac</i>
                    <span class="menu-text">Préstamo</span>
                </div>
            
        </div>

        <!-- Devolución -->
        <div class="col s6 m6 l3">
            
                <div class="card menu-btn z-depth-2"
                style="cursor:pointer;"
                onclick="irADevoluciones()">
                    <i class="material-icons menu-icon">qr_code_scanner</i>
                    <span class="menu-text">Devolución</span>
                </div>
            
        </div>

        <!-- Ajustes -->
        <div class="col s6 m6 l3">
            
                <div class="card menu-btn z-depth-2"
                style="cursor:pointer;"
                onclick="irAjustesEquipo()">
                    <i class="material-icons menu-icon">build</i>
                    <span class="menu-text">Ajustes</span>
                </div>
            
        </div>

        <!-- Eliminar equipo -->
        <div class="col s6 m6 l3">
            
                <div class="card menu-btn z-depth-2"
                style="cursor:pointer;"
                onclick="irEqEliminado()">
                    <i class="material-icons menu-icon">delete</i>
                    <span class="menu-text">Eliminar equipo</span>
                </div>
            
        </div>

        <!-- Análisis -->
        <div class="col s6 m6 l3">
            
                <div class="card menu-btn z-depth-2"
                style="cursor:pointer;"
                onclick="irAnalisis()">
                    <i class="material-icons menu-icon">bar_chart</i>
                    <span class="menu-text">Análisis</span>
                </div>
          
        </div>

        <!-- Alumnos -->
        <div class="col s6 m6 l3">
           
                <div class="card menu-btn z-depth-2"
                style="cursor:pointer;"
                onclick="irAlumnos()">
                    <i class="material-icons menu-icon">person</i>
                    <span class="menu-text">Alumnos</span>
                </div>
            
        </div>

        <!-- Cerrar sesión -->
        <div class="col s6 m6 l3">
            <div class="card menu-btn z-depth-2" onclick="cerrarSesion()">
                <i class="material-icons menu-icon">exit_to_app</i>
                <span class="menu-text">Cerrar sesión</span>
            </div>
        </div>

    </div>
</div>

<script src="js/jquery.min.js"></script>
<script src="js/materialize.min.js"></script>
<script src="js/navigation.js"></script>
<script src="js/menu.js"></script>


</body>
</html>
