<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="analisis.aspx.cs" Inherits="AppUDL2.analisis" %>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">

    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>

    <title>Análisis</title>

    <link href="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/css/materialize.min.css" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
    <link href="css/navigation.css" rel="stylesheet"/>
    <link href="css/analisis.css" rel="stylesheet"/>

</head>
<body>

<form id="form1" runat="server">

    <!-- NAV -->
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
        <li><a href="EliminarEq.aspx" class="ks-sidenav-link"><i class="material-icons">delete</i>Eliminar equipo</a></li>
        <li><a href="analisis.aspx" class="ks-sidenav-link"><i class="material-icons">bar_chart</i>Análisis</a></li>
        <li><a href="alumnos.aspx" class="ks-sidenav-link"><i class="material-icons">person</i>Alumnos</a></li>

        <li class="divider"></li>
        <li>
            <a href="#!" class="ks-sidenav-link" onclick="cerrarSesion()">
                <i class="material-icons">exit_to_app</i>Cerrar sesión
            </a>
        </li>
    </ul>

<!-- CONTENIDO -->
<div class="container" style="margin-top:30px;">

  <div class="row">
    <div class="col s12 center-align">
      <h3>Estado de los Equipos</h3>
      <div id="graficasdeEquipos"></div>
    </div>
  </div>

  <!-- =========================
       ALUMNOS CON MÁS PRÉSTAMOS
       ========================= -->
<div class="row" style="margin-top:40px;">
  <div class="col s12">
    <h4>Alumnos con más préstamos</h4>
  </div>
</div>

<form id="formFiltroFechas"></form>

<!-- FILTRO -->
<div class="row ks-analisis-filtro">
  <div class="input-field col s4">
    <input type="text" id="buscadorAlumno" placeholder="Buscar alumno"
           name="alumnoFiltro" form="formFiltroFechas">
  </div>

  <div class="input-field col s3">
    <input type="date" id="fechaInicio"
           name="fechaInicio" form="formFiltroFechas">
    <label for="fechaInicio" class="active">Desde</label>
  </div>

  <div class="input-field col s3">
    <input type="date" id="fechaFin"
           name="fechaFin" form="formFiltroFechas">
    <label for="fechaFin" class="active">Hasta</label>
  </div>

  <div class="input-field col s2 center-align">
    <button type="submit" id="btnBuscarFiltro" class="btn ks-analisis-btn"
            form="formFiltroFechas">
      <i class="material-icons">search</i>
    </button>
  </div>
</div>

<div class="row">
  <div class="col s12">
    <div id="graficaTopAlumnos"></div>
    <div id="graficaDetalleAlumno"></div>
  </div>
</div>

  <!-- =========================
       EQUIPOS MÁS PRESTADOS
       ========================= -->
  <div class="row" style="margin-top:40px;">
    <div class="col s12">
      <h3>Equipos más prestados</h3>
    </div>
  </div>

  <!-- FILTRO -->
  <div class="row ks-analisis-filtro">
    <div class="input-field col s4">
      <input type="text" id="buscadorEquipo" placeholder="Buscar por nombre de equipo o código">
    </div>

    <div class="input-field col s3">
      <input type="date" id="fechaInicioEquipos">
      <label for="fechaInicioEquipos" class="active">Desde</label>
    </div>

    <div class="input-field col s3">
      <input type="date" id="fechaFinEquipos">
      <label for="fechaFinEquipos" class="active">Hasta</label>
    </div>

    <div class="input-field col s2 center-align">
      <button type="button" id="btnBuscarFiltroEquipos" class="btn ks-analisis-btn">
        <i class="material-icons">search</i>
      </button>
    </div>
  </div>

  <div class="row">
    <div class="col s12">
      <div id="graficaEquiposMasPrestados"></div>
    </div>
  </div>

  <!-- =========================
       HORAS DE USO
       ========================= -->
  <div class="row" style="margin-top:50px;">
    <div class="col s12">
      <h3 class="center-align">Horas de uso del equipo</h3>
    </div>
  </div>

  <!-- FILTRO -->
  <div class="row ks-analisis-filtro">
    <div class="input-field col s4">
      <input type="text" id="buscadorTiempoEquipo" placeholder="Buscar por número de equipo">
    </div>

    <div class="input-field col s3">
      <input type="date" id="fechaInicioTiempo">
      <label for="fechaInicioTiempo" class="active">Desde</label>
    </div>

    <div class="input-field col s3">
      <input type="date" id="fechaFinTiempo">
      <label for="fechaFinTiempo" class="active">Hasta</label>
    </div>

    <div class="input-field col s2 center-align">
      <button type="button" id="btnBuscarTiempoEquipos" class="btn ks-analisis-btn">
        <i class="material-icons">search</i>
      </button>
    </div>
  </div>

  <div class="row">
    <div class="col s12">
      <div id="tiempodeUsodeEquipos" style="height:400px;"></div>
    </div>
  </div>

</div>



</form>

<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/js/materialize.min.js"></script>
<script src="js/navigation.js"></script>
<script src="https://cdn.jsdelivr.net/npm/apexcharts"></script>

<script src="js/analisis.js"></script>

</body>
</html>
