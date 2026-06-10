<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="alumnos.aspx.cs" Inherits="AppUDL2.alumnos" %>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">

     <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>

    <title>Alumnos</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/css/materialize.min.css" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />

    <!-- Navegación y módulo -->
    <link href="css/navigation.css" rel="stylesheet"/>
    <link href="css/alumnos.css" rel="stylesheet"/>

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

<br>

    <!-- =====================
     BUSCADOR ALUMNOS
     ===================== -->
        <div class="row">
            <div class="input-field col s12">
                <i class="material-icons prefix">search</i>
                <input type="text" id="buscadorAlumnos">
                <label for="buscadorAlumnos">Buscar alumno</label>
            </div>
        </div>




    <!-- ===================== CONTENEDOR ALUMNOS ===================== -->
        <div class="container ks-alumnos-container">
            <div id="listaAlumnos" class="row"></div>
        </div>

        <!-- ===================== TEMPLATE CARD (OCULTO) ===================== -->
        <div id="alumnoTemplate" class="col s12 m6 l4" style="display:none;">
            <div class="card ks-alumno-card">
                <div class="card-content center-align">

                    <div class="ks-alumno-avatar">
                        <img src="assets/img/Leo1.png" class="ks-alumno-img">
                    </div>

                    <p class="ks-label">Nombre:</p>
                    <p class="ks-valor nombre">Kenia Castillo</p>

                    <p class="ks-label">Matrícula:</p>
                    <p class="ks-valor matricula">182855</p>

                    <p class="ks-label">Grupo:</p>
                    <p class="ks-valor grupo">9001</p>

                </div>

            <div class="card-action ks-card-actions">

                <!-- BOTÓN BLOQUEO -->
                <button class="btn-floating ks-btn-lock" value="0">
                    <i class="material-icons">lock</i>
                </button>

                <!-- ⭐ BOTÓN ASIGNACIÓN -->
                <button class="btn-floating ks-btn-asignacion">
                    <i class="material-icons">star_border</i>
                </button>

                <!-- BOTÓN HISTORIAL -->
                <button class="btn ks-btn-historial">
                    <i class="material-icons ks-icon-historial">description</i>
                    <span class="ks-text-historial">Historial</span>
                </button>

            </div>

            </div>
        </div>




    <div>
    
    </div>

<!-- =====================
     MODAL BLOQUEAR ALUMNO
     ===================== -->
<div id="modalBloquearAlumno" class="modal ks-modal-bloqueo">

    <!-- HEADER TIPO NAV -->
    <nav class="ks-modal-nav">
        <div class="nav-wrapper">
            <span class="ks-modal-title">Bloquear</span>
        </div>
    </nav>

    <!-- CONTENIDO -->
    <div class="modal-content ks-modal-body center-align">

        <!-- AVATAR -->
        <div class="ks-modal-avatar">
            <img id="modalImgAlumno" src="assets/img/Leo1.png">
        </div>

        <!-- NOMBRE -->
        <h6 id="modalNombreAlumno">Nombre Alumno</h6>

        
        <!-- FECHA ACTUAL -->
        <div class="row ks-row-fecha">
            <div class="col s12 ks-fecha-actual">
                <span class="ks-label-fecha">Fecha de bloqueo:</span>
                <span id="fechaBloqueoActual" class="ks-valor-fecha"></span>
            </div>
        </div>

        <!-- TERMINO DE BLOQUEO -->
        <div class="row ks-row-fecha">
            <div class="col s12 ks-fecha-picker">
                <span class="ks-label-fecha">Término de bloqueo:</span>
                <input type="date" id="fechaBloqueo">
            </div>
        </div>

        <!-- DÍAS BLOQUEADO -->
        <div class="row ks-dias-bloqueo">
            <div class="col s12">
                <span class="ks-label-fecha">Días bloqueado:</span>
                <span id="diasBloqueado" class="ks-valor-fecha">0</span>
            </div>
        </div>

        <!-- DESCRIPCIÓN BLOQUEO -->
        <div class="row ks-row-fecha">
            <div class="col s12 ks-fecha-picker">
                <span class="ks-label-fecha">Descripción del bloqueo:</span>
                <textarea id="descripBlock" maxlength="250"></textarea>
            </div>
        </div>

    </div>

    <!-- FOOTER -->
    <div class="modal-footer ks-modal-footer" >
        <button id="btnConfirmarBloqueo" class="btn-floating ks-btn-confirmar">
            <i class="material-icons">check</i>
        </button>

        <button class="btn-floating ks-btn-cancelar modal-close">
            <i class="material-icons">close</i>
        </button>
    </div>

</div>

<!-- =====================
     MODAL DESBLOQUEAR ALUMNO
     ===================== -->
<div id="modalDesbloquearAlumno" class="modal ks-modal-desbloqueo">

    <!-- HEADER TIPO NAV (GRIS) -->
    <nav class="ks-modal-nav-desbloqueo">
        <div class="nav-wrapper">
            <span class="ks-modal-title">Bloqueado</span>
        </div>
    </nav>

    <!-- CONTENIDO -->
    <div class="modal-content ks-modal-body center-align">

        <!-- AVATAR -->
        <div class="ks-modal-avatar">
            <img id="modalImgAlumnoDesb" src="assets/img/Leo1.png">
        </div>

        <!-- NOMBRE -->
        <h6 id="modalNombreAlumnoDesb">Nombre Alumno</h6>

        <!-- FECHA BLOQUEO -->
        <div class="row ks-row-fecha">
            <div class="col s12 ks-fecha-actual">
                <span class="ks-label-fecha">Fecha de bloqueo:</span>
                <span id="fechaBloqueoDesb" class="ks-valor-fecha"></span>
            </div>
        </div>

        <!-- FECHA DESBLOQUEO -->
        <div class="row ks-row-fecha">
            <div class="col s12 ks-fecha-actual">
                <span class="ks-label-fecha">Fecha de desbloqueo:</span>
                <span id="fechaDesbloqueoDesb" class="ks-valor-fecha"></span>
            </div>
        </div>

        <!-- DÍAS BLOQUEADO -->
        <div class="row ks-dias-bloqueo">
            <div class="col s12">
                <span class="ks-label-fecha">Días bloqueado:</span>
                <span id="diasBloqueadoDesb" class="ks-valor-fecha"></span>
            </div>
        </div>

        <!-- DESCRIPCIÓN -->
        <div class="row ks-row-fecha">
            <div class="col s12 ks-fecha-actual">
                <span class="ks-label-fecha">Motivo del bloqueo:</span>
                <span id="descripBlockDesb" class="ks-valor-fecha"></span>
            </div>
        </div>

        <!-- DESCRIPCIÓN DESBLOQUEO -->
            <div class="row ks-row-fecha">
                <div class="col s12 ks-fecha-picker">
                    <span class="ks-label-fecha">Motivo del desbloqueo:</span>
                    <textarea id="descripDesbloqueo" maxlength="250"></textarea>
                </div>
            </div>

    </div>

    <!-- FOOTER -->
    <div class="modal-footer ks-modal-footer">
        <button id="btnDesbloquearAlumno" class="btn-floating ks-btn-confirmar">
            <i class="material-icons">lock_open</i>
        </button>

        <button class="btn-floating ks-btn-cancelar modal-close">
            <i class="material-icons">close</i>
        </button>
    </div>

</div>

<!-- =====================
     MODAL ASIGNAR EQUIPO
     ===================== -->
            <div id="modalAsignarEquipo" class="modal ks-modal-asignacion">

                <!-- HEADER -->
                <nav class="ks-modal-nav">
                    <div class="nav-wrapper">
                        <span class="ks-modal-title">Equipo asignado</span>
                    </div>
                </nav>

                <!-- CONTENIDO -->
                <div class="modal-content ks-modal-body">

                    <!-- SELECT EQUIPOS -->
                    <div class="ks-select-wrapper">

                        <p class="ks-label-select">Equipos disponibles</p>

                        <select id="selectEquipoAsignar" class="ks-select-asignar">
                            <option value="" disabled selected>Seleccionar equipo</option>
                        </select>

                    </div>

                    <!-- DATOS DEL EQUIPO -->
                    <div class="ks-datos-equipo" style="margin-top:20px;">

                        <p class="ks-label">Modelo</p>
                        <p class="ks-valor" id="asigModelo">—</p>

                        <p class="ks-label">Número de serie</p>
                        <p class="ks-valor" id="asigSerie">—</p>

                        <p class="ks-label">No. equipo</p>
                        <p class="ks-valor" id="asigEtiqueta">—</p>

                    </div>

                </div>

                <!-- FOOTER -->
                <div class="modal-footer ks-modal-footer">

                    <button
                        type="button"
                        id="btnConfirmarAsignacion"
                        class="btn ks-btn-confirmar"
                        style="background: var(--udl-azul); border-radius:20px;"
                    >
                        Confirmar asignación
                    </button>

                </div>

            </div>

     <!-- =====================
     MODAL EQUIPO YA ASIGNADO
     ===================== -->
        <div id="modalEquipoAsignado" class="modal ks-modal-asignado">

            <!-- HEADER AZUL -->
            <nav class="ks-modal-nav-asignado">
                <div class="nav-wrapper">
                    <span class="ks-modal-title">Equipo asignado</span>
                </div>
            </nav>

            <!-- CONTENIDO -->
            <div class="modal-content ks-modal-body">

                <!-- SELECT EQUIPOS -->
                <div class="ks-select-wrapper">

                    <p class="ks-label-select">Equipo actual / Cambiar equipo</p>

                    <select id="selectEquipoAsignado" class="ks-select-asignado">
                        <option value="" disabled selected>Seleccionar equipo</option>
                    </select>

                </div>
                
                <!-- DATOS DEL EQUIPO -->
                <div class="ks-datos-equipo" style="margin-top:20px;">

                    <p class="ks-label">Modelo</p>
                    <p class="ks-valor" id="asignadoModelo">—</p>

                    <p class="ks-label">Número de serie</p>
                    <p class="ks-valor" id="asignadoSerie">—</p>

                    <p class="ks-label">No. equipo</p>
                    <p class="ks-valor" id="asignadoEtiqueta">—</p>

                </div>

            </div>

            <!-- FOOTER -->
            <div class="modal-footer ks-modal-footer">

                <button
                    type="button"
                    id="btnConfirmarCambiosAsignacion"
                    class="btn ks-btn-confirmar-cambios"
                    style="background: var(--udl-rojo); border-radius:20px;"
                >
                    Confirmar cambios
                </button>

            </div>

        </div>

        <!-- =====================
            MODAL HISTORIAL ALUMNO
            ===================== -->
        <div id="modalHistorialAlumno" class="modal ks-modal-historial">

            <!-- HEADER AZUL -->
            <nav class="ks-modal-nav-historial">
                <div class="nav-wrapper">
                    <span class="ks-modal-title">Historial</span>
                </div>
            </nav>

            <!-- CONTENIDO -->
            <div class="modal-content ks-modal-body center-align">

                <!-- AVATAR -->
                <div class="ks-modal-avatar">
                    <img id="historialImgAlumno" src="assets/img/Leo1.png">
                </div>

                <!-- NOMBRE -->
                <h6 id="historialNombreAlumno">Nombre Alumno</h6>

                <!-- BOTONES FILTRO -->
                <div class="ks-historial-filtros">

                    <button class="btn ks-btn-hist-filtro" data-tipo="4">P</button>
                    <button class="btn ks-btn-hist-filtro" data-tipo="5">Dv</button>
                    <button class="btn ks-btn-hist-filtro" data-tipo="B">B</button>
                    <button class="btn ks-btn-hist-filtro" data-tipo="A">Ds</button>

                </div>

                <!-- TABLA -->
                <div class="ks-historial-tabla-wrapper">

                    <table class="striped centered ks-historial-tabla">
                        <thead>
                            <tr>
                                <th>Resp</th>
                                <th>Fecha</th>
                                <th>Hora</th>
                                <th>Detalles</th>
                            </tr>
                        </thead>
                        <tbody id="historialBody">
                            <tr>
                                <td colspan="4">Sin registros</td>
                            </tr>
                        </tbody>
                    </table>

                </div>

            </div>

        </div>

    </form>

    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/js/materialize.min.js"></script>
    <script src="https://unpkg.com/jsqr/dist/jsQR.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>

    <script src="js/navigation.js"></script>
    <script src="js/alumnos.js"></script>        
</body>
</html>
