
<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="agregarEq.aspx.cs" Inherits="AppUDL2.agregarEq" %>

<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head id="Head1" runat="server">
    <meta charset="utf-8" />
    <title>Agregar Equipo</title>

    <!-- 📦 Materialize CSS -->
    <link rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/css/materialize.min.css"/>

    <!-- 🎨 Google Icons -->
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet"/>
    <link rel="stylesheet" href="css/navigation.css">
    <link rel="stylesheet" href="css/agregarEq.css">
    <!-- 📱 Responsive -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
</head>

<body class="grey lighten-4">

<form id="form2" runat="server">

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


  <div class="container" style="margin-top:40px; max-width:800px;">

    <div class="card z-depth-3">

      <!-- HEADER -->
      <div class="card-content center" style="border-bottom:1px solid #eee;">
        <img src="assets/img/Logo.png" style="height:50px;" />
        <h4 class="titulo-modal">Agregar Equipo</h4>
        <img src="assets/img/Logo.png" style="height:50px;" />
      </div>

      <!-- BODY -->
      <div class="card-content">

        <div class="row center">
          <i class="material-icons black-text" style="font-size:65px;">desktop_mac</i>
        </div>

        <!-- FORMULARIO -->
        <div class="row">

          <!-- NO EQUIPO (oculto como antes) -->
          <div class="input-field col s12 m6" style="display:none;">
            <label class="active">No de Equipo</label>
            <p id="no_equipo_label"
               class="black-text"
               style="font-size:18px;font-weight:bold;">--</p>
          </div>

          <!-- ETQ EQUIPO -->
          <div class="input-field col s12 m6">
            <input id="etq_equipo" type="text" class="validate" required />
            <label for="etq_equipo">Etiqueta de Equipo</label>
          </div>

        </div>

        <div class="row">
          <div class="input-field col s12">
            <input id="modelo" type="text" class="validate" required />
            <label for="modelo">Modelo</label>
          </div>
        </div>

        <div class="row">
          <div class="input-field col s12">
            <input id="no_serie" type="text" class="validate" required />
            <label for="no_serie">No Serie</label>
          </div>
        </div>

        <div class="row">
          <div class="input-field col s12">
            <select id="status" required>
              <option value="" disabled selected>Selecciona un status</option>
            </select>
            <label>Status</label>
          </div>
        </div>

      </div>

      <!-- FOOTER -->
      <div class="card-action right-align">
        <button type="button" class="btn black">
          <i class="material-icons">check</i>
        </button>

        <a href="menu.aspx" class="btn red">
          <i class="material-icons">close</i>
        </a>
      </div>

    </div>

  </div>

</form>


    <!-- 📦 jQuery (requerido por Materialize) -->
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>

    <!-- 📦 Materialize JS -->
    <script
        src="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/js/materialize.min.js">
    </script>

    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>

    <!-- 🚀 Init Materialize -->
    <script>
        document.addEventListener('DOMContentLoaded', function () {
            M.AutoInit();
        });
    </script>
    <script src="js/navigation.js"></script>
    <script src="js/agregarEq.js"></script>
</body>
</html>
