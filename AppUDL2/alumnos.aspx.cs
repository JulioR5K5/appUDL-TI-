//alumnos.aspx.cs
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using System.Web.UI;
using System.Security.Cryptography;
using System.Web.UI.WebControls;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Text;

namespace AppUDL2
{
    public partial class alumnos : cookiesBase
    {
        protected void Page_Load(object sender, EventArgs e)
        {

        }

        private static string ClaveKey = "Julio_PrestamoEq";

        public static string GeneraToken(string mensaje)
        {
            using (var hmac = new HMACSHA256(Encoding.UTF8.GetBytes(ClaveKey)))
            {
                byte[] hash = hmac.ComputeHash(Encoding.UTF8.GetBytes(mensaje));
                return Convert.ToBase64String(hash);
            }
        }

        // ===============================
        // ALUMNOS – LISTADO GENERAL
        // ===============================
     /*   [WebMethod]
        public static string ObtenerAlumnosActivos()
        {
            try
            {
                string mensaje = "";
                string token = GeneraToken(mensaje);

                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.ObtenerAlumnosActivos(token);
                ws.Close();

                if (json.StartsWith("error"))
                    return "{\"error\":\"" + json + "\"}";

                var serializer = new JavaScriptSerializer();
                // Aumentamos el límite por si la lista de fotos es muy pesada
                serializer.MaxJsonLength = int.MaxValue;

                var lista = serializer.Deserialize<List<Dictionary<string, object>>>(json);

                // =====================================
                // 🔥 OBTENER FOTO REAL POR MATRÍCULA
                // =====================================
                foreach (var alumno in lista)
                {
                    
                    alumno["imagen"] = "../assets/img/Leo1.png";

                    try
                    {
                        if (alumno.ContainsKey("matricula") && alumno["matricula"] != null)
                        {
                            string matricula = alumno["matricula"].ToString().Trim();

                            string apiUrl = "https://api.udlonline.net/solicitudCredencialAPI/operador.php" +
                                            "?apikey=d1756ba871088221d467ffaa80a26a4e" +
                                            "&call=getFoto" +
                                            "&matricula=" + matricula +
                                            "&tipo=Alumno";

                            System.Net.ServicePointManager.SecurityProtocol = (System.Net.SecurityProtocolType)3072;

                            using (var client = new System.Net.WebClient())
                            {
                                // Descargamos el JSON de la foto
                                string respuestaFoto = client.DownloadString(apiUrl);
                                var jsonFoto = serializer.Deserialize<Dictionary<string, object>>(respuestaFoto);

                                if (jsonFoto != null && jsonFoto.ContainsKey("data") && jsonFoto["data"] != null)
                                {
                                    string fotoBase64 = jsonFoto["data"].ToString().Trim();

                                    // 2. Solo si la foto tiene contenido real, sobrescribimos el default
                                    // Filtramos strings vacíos o que no parezcan contenido de imagen
                                    if (!string.IsNullOrEmpty(fotoBase64) && fotoBase64.Length > 50)
                                    {
                                        alumno["imagen"] = fotoBase64;
                                    }
                                }
                            }
                        }
                    }
                    catch
                    {
                        // Si falla la API,  ya tiene el valor "assets/img/Leo1.png"
                    }
                }

                return serializer.Serialize(lista);
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }*/


        [WebMethod]
        public static string ObtenerAlumnosActivos()
        {
            try
            {
                string mensaje = "";
                string token = GeneraToken(mensaje);

                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.ObtenerAlumnosActivos(token);
                ws.Close();

                if (json.StartsWith("error"))
                    return "{\"error\":\"" + json + "\"}";

                var serializer = new JavaScriptSerializer();
                serializer.MaxJsonLength = int.MaxValue;

                var lista = serializer.Deserialize<List<Dictionary<string, object>>>(json);

                foreach (var alumno in lista)
                {
                    try
                    {
                        string matricula = alumno["matricula"].ToString().Trim();
                        string apiUrl = "https://api.udlonline.net/solicitudCredencialAPI/operador.php" +
                                        "?apikey=d1756ba871088221d467ffaa80a26a4e" +
                                        "&call=getFoto" +
                                        "&matricula=" + matricula +
                                        "&tipo=Alumno";

                        System.Net.ServicePointManager.SecurityProtocol = (System.Net.SecurityProtocolType)3072;

                        using (var client = new System.Net.WebClient())
                        {
                            string respuestaFoto = client.DownloadString(apiUrl);
                            var jsonFoto = serializer.Deserialize<Dictionary<string, object>>(respuestaFoto);

                            if (jsonFoto != null && jsonFoto.ContainsKey("data") && jsonFoto["data"] != null)
                            {
                                // Limpiamos las barras invertidas por si vienen del JSON (https:\/\/...)
                                string fotoApi = jsonFoto["data"].ToString().Replace("\\", "").Trim();

                                // Verificación definitiva
                                bool esImagenDefault = fotoApi.ToLower().Contains("user.png") ||
                                                      fotoApi.ToLower() == "null" ||
                                                      string.IsNullOrEmpty(fotoApi);

                                if (esImagenDefault)
                                {
                                    alumno["imagen"] = "assets/img/Leo1.png";
                                }
                                else
                                {
                                    alumno["imagen"] = fotoApi;
                                }
                            }
                            else
                            {
                                alumno["imagen"] = "assets/img/Leo1.png";
                            }
                        }
                    }
                    catch
                    {
                        alumno["imagen"] = "assets/img/Leo1.png";
                    }
                }

                return serializer.Serialize(lista);
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }

        // ===============================
        // BLOQUEAR ALUMNO 
        // ===============================
        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string RegistrarBloqueoAlumno(
            string id_alumno,
            string id_user,
            string fe_bloq,
            string fe_desbloc,
            string day_block,
            string descrip_block
        )
        {
            try
            {
                // ==========================
                // GENERAR TOKEN
                // ==========================
                string mensaje = "" + id_alumno + id_user + fe_bloq + fe_desbloc + day_block + descrip_block;
                string token = GeneraToken(mensaje);

                // ==========================
                // LLAMAR BACKEND REAL
                // ==========================
               //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string respuesta = ws.RegistrarBloqueoAlumno(
                    id_alumno,
                    id_user,
                    fe_bloq,
                    fe_desbloc,
                    day_block,
                    descrip_block,
                    token
                );

                ws.Close();

                // ==========================
                // RETORNAR RESPUESTA AL JS
                // ==========================
                return respuesta;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }

        // ===============================
        // OBTENER ÚLTIMO BLOQUEO ALUMNO
        // ===============================
        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string ObtenerUltimoBloqueoAlumno(
            string id_alumno
        )
        {
            try
            {
                if (string.IsNullOrWhiteSpace(id_alumno))
                    return "{\"error\":\"Falta id_alumno.\"}";

                // ==========================
                // GENERAR TOKEN
                // ==========================
                string mensaje = "" + id_alumno;
                string token = GeneraToken(mensaje);

                // ==========================
                // LLAMAR BACKEND REAL
                // ==========================
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string respuesta = ws.ObtenerUltimoBloqueoAlumno(
                    id_alumno,
                    token
                );

                ws.Close();

                // ==========================
                // RETORNAR RESPUESTA AL JS
                // ==========================
                return respuesta;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }


        // ===============================
        // DESBLOQUEAR ALUMNO ANTES DE TIEMPO
        // ===============================
        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string DesbloquearAlumnoAntesDeTiempo(
            string id_alumno,
            string id_user,
            string fec_problock,
            string fec_prodesblock,
            string fe_desbloqueado,
            string descripcion_desblock
        )
        {
            try
            {
                // ==========================
                // VALIDACIONES
                // ==========================
                if (string.IsNullOrWhiteSpace(id_alumno))
                    return "{\"error\":\"Falta id_alumno.\"}";

                if (string.IsNullOrWhiteSpace(id_user))
                    return "{\"error\":\"Falta id_user.\"}";

                if (string.IsNullOrWhiteSpace(fec_problock))
                    return "{\"error\":\"Falta fec_problock.\"}";

                if (string.IsNullOrWhiteSpace(fec_prodesblock))
                    return "{\"error\":\"Falta fec_prodesblock.\"}";

                if (string.IsNullOrWhiteSpace(fe_desbloqueado))
                    return "{\"error\":\"Falta fe_desbloqueado.\"}";

                if (string.IsNullOrWhiteSpace(descripcion_desblock))
                    descripcion_desblock = "el administrador no justifico el desbloqueo";


                string mensaje =
                    "" + id_alumno +
                    id_user +
                    fec_problock +
                    fec_prodesblock +
                    fe_desbloqueado +
                    descripcion_desblock;

                string token = GeneraToken(mensaje);

               //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
               var ws = new referencesUDL.WebService1SoapClient();
                string respuesta = ws.DesbloquearAlumnoAntesDeTiempo(
                    id_alumno,
                    id_user,
                    fec_problock,
                    fec_prodesblock,
                    fe_desbloqueado,
                    descripcion_desblock,
                    token
                );

                ws.Close();


                return respuesta;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }

        // ===============================
        // ACTUALIZAR DÍAS BLOQUEADOS 
        // ===============================
        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string ActualizarDiasBloqueado()
        {
            try
            {
                // ==========================
                // GENERAR TOKEN
                // ==========================
                string mensaje = "";
                string token = GeneraToken(mensaje);

                // ==========================
                // LLAMAR BACKEND REAL
                // ==========================
               // var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
               var ws = new referencesUDL.WebService1SoapClient();
                string respuesta = ws.ActualizarDiasBloqueado(token);

                ws.Close();

                // ==========================
                // RETORNAR RESPUESTA AL JS
                // ==========================
                return respuesta;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string DesbloquearAlumnosAutomaticamente()
        {
            try
            {
                // ==========================
                // GENERAR TOKEN
                // ==========================
                string mensaje = "";
                string token = GeneraToken(mensaje);

                // ==========================
                // LLAMAR BACKEND REAL
                // ==========================
                
               //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
               var ws = new referencesUDL.WebService1SoapClient();
                string respuesta = ws.DesbloquearAlumnosAutomaticamente(token);

                ws.Close();

                // ==========================
                // RETORNAR RESPUESTA AL JS
                // ==========================
                return respuesta;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }


        //Funciones para asignar equipo a alumnos

        // ===============================
        // OBTENER EQUIPOS DISPONIBLES
        // ===============================
        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string ObtenerEquiposDisponibles()
        {
            try
            {
                string mensaje = "";
                string token = GeneraToken(mensaje);

                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string respuesta = ws.ObtenerEquiposDisponibles(token);

                ws.Close();

                return respuesta;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }






        // ===============================
        // OBTENER DATOS EQUIPO SELECCIONADO
        // ===============================
        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string ObtenerDatosEquipoSeleccionado(
            string id_equipo
        )
        {
            try
            {
                if (string.IsNullOrWhiteSpace(id_equipo))
                    return "{\"error\":\"Falta id_equipo.\"}";

                // ==========================
                // GENERAR TOKEN
                // ==========================
                string mensaje = "" + id_equipo;
                string token = GeneraToken(mensaje);

                // ==========================
                // LLAMAR BACKEND REAL
                // ==========================
               //
                
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string respuesta = ws.ObtenerDatosEquipoSeleccionado(
                    id_equipo,
                    token
                );

                ws.Close();

                // ==========================
                // RETORNAR RESPUESTA AL JS
                // ==========================
                return respuesta;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }

        // ===============================
        // REGISTRAR ASIGNACIÓN EQUIPO
        // ===============================
        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string RegistrarAsignacionEquipo(
            string id_equipo,
            string id_admin,
            string id_alumno
        )
        {
            try
            {
                if (string.IsNullOrWhiteSpace(id_equipo))
                    return "{\"error\":\"Falta id_equipo.\"}";

                if (string.IsNullOrWhiteSpace(id_admin))
                    return "{\"error\":\"Falta id_admin.\"}";

                if (string.IsNullOrWhiteSpace(id_alumno))
                    return "{\"error\":\"Falta id_alumno.\"}";

                // ==========================
                // GENERAR TOKEN
                // ==========================
                string mensaje = "" + id_equipo + id_admin + id_alumno;
                string token = GeneraToken(mensaje);

                // ==========================
                // LLAMAR BACKEND REAL
                // ==========================
                
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string respuesta = ws.RegistrarAsignacionEquipo(
                    id_equipo,
                    id_admin,
                    id_alumno,
                    token
                );

                ws.Close();

                // ==========================
                // RETORNAR RESPUESTA AL JS
                // ==========================
                return respuesta;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }


        // ===============================
        // REGISTRAR DESASIGNACIÓN EQUIPO
        // ===============================

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string RegistrarDesasignacionEquipo(
            string id_equipo,
            string id_admin,
            string id_alumno
        )
        {
            try
            {
                if (string.IsNullOrWhiteSpace(id_equipo))
                    return "{\"error\":\"Falta id_equipo.\"}";

                if (string.IsNullOrWhiteSpace(id_admin))
                    return "{\"error\":\"Falta id_admin.\"}";

                if (string.IsNullOrWhiteSpace(id_alumno))
                    return "{\"error\":\"Falta id_alumno.\"}";

                // ==========================
                // GENERAR TOKEN (MISMA LÓGICA QUE ASIGNACIÓN)
                // ==========================
                string mensaje = "" + id_equipo + id_admin + id_alumno;
                string token = GeneraToken(mensaje);

                // ==========================
                // LLAMAR BACKEND REAL
                // ==========================
                
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string respuesta = ws.RegistrarDesasignacionEquipo(
                    id_equipo,
                    id_admin,
                    id_alumno,
                    token
                );

                ws.Close();

                // ==========================
                // RETORNAR RESPUESTA AL JS
                // ==========================
                return respuesta;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }



        //Terminan funciones para asignar equipo


        // ===============================
        // HISTORIAL ALUMNO – PRÉSTAMOS
        // ===============================
        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string ObtenerHistorialPrestamosAlumno(string id_alumno)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(id_alumno))
                    return "{\"error\":\"Falta id_alumno.\"}";

                // ==========================
                // GENERAR TOKEN
                // ==========================
                string mensaje = "" + id_alumno;
                string token = GeneraToken(mensaje);

                // ==========================
                // LLAMAR BACKEND REAL
                // ==========================
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string respuesta = ws.ObtenerHistorialPrestamosAlumno(
                    id_alumno,
                    token
                );

                ws.Close();

                return respuesta;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }

        // ===============================
        // HISTORIAL ALUMNO – DEVOLUCIONES
        // ===============================
        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string ObtenerHistorialDevolucionesAlumno(string id_alumno)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(id_alumno))
                    return "{\"error\":\"Falta id_alumno.\"}";

                // ==========================
                // GENERAR TOKEN
                // ==========================
                string mensaje = "" + id_alumno;
                string token = GeneraToken(mensaje);

                // ==========================
                // LLAMAR BACKEND REAL
                // ==========================
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string respuesta = ws.ObtenerHistorialDevolucionesAlumno(
                    id_alumno,
                    token
                );

                ws.Close();

                return respuesta;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }

        // ===============================
        // HISTORIAL ALUMNO – BLOQUEOS
        // ===============================
        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string ObtenerHistorialBloqueosAlumno(string id_alumno)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(id_alumno))
                    return "{\"error\":\"Falta id_alumno.\"}";

                // ==========================
                // GENERAR TOKEN
                // ==========================
                string mensaje = "" + id_alumno;
                string token = GeneraToken(mensaje);

                // ==========================
                // LLAMAR BACKEND REAL
                // ==========================
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string respuesta = ws.ObtenerHistorialBloqueosAlumno(
                    id_alumno,
                    token
                );

                ws.Close();

                return respuesta;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }

        // ===============================
        // HISTORIAL ALUMNO – DESBLOQUEOS
        // ===============================
        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string ObtenerHistorialDesbloqueosAlumno(string id_alumno)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(id_alumno))
                    return "{\"error\":\"Falta id_alumno.\"}";

                // ==========================
                // GENERAR TOKEN
                // ==========================
                string mensaje = "" + id_alumno;
                string token = GeneraToken(mensaje);

                // ==========================
                // LLAMAR BACKEND REAL
                // ==========================
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string respuesta = ws.ObtenerHistorialDesbloqueosAlumno(
                    id_alumno,
                    token
                );

                ws.Close();

                return respuesta;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }



    }
}