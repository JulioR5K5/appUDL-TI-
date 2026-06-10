//prestamos.aspx.cs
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
    public partial class prestamos : cookiesBase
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


        [WebMethod]
        public static string ObtenerEquipos()
        {
            try
            {
                string mensaje = "";
                string token = GeneraToken(mensaje);

                
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                
                string json = ws.ObtenerEquipos(token);

                ws.Close();

                return json;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }


        [WebMethod]
        public static string VerificarYObtenerAlumno(string matricula)
        {
            try
            {
                string mensaje = matricula.Trim();
                string token = GeneraToken(mensaje);

                var serializer = new JavaScriptSerializer();
                var alumno = new Dictionary<string, object>();

                using (var ws = new referencesUDL.WebService1SoapClient())
                {
                    string estado = ws.Acutaliza_Alumno_AppUdl(matricula, token);

                    if (string.IsNullOrWhiteSpace(estado) || estado.Trim().StartsWith("error", StringComparison.OrdinalIgnoreCase))
                    {
                        string mensajeError = string.IsNullOrWhiteSpace(estado) ? "Usuario no registrado" : estado.Replace("\"", "'");
                        return "{\"error\":\"" + mensajeError + "\", \"estado\":\"error\"}";
                    }

                    // 🚨 ELIMINADO: Se quitó 'ObtenerDatosCompletosPorMatricula' porque su token con correo no sirve.
                }

                // ----------------------------
                // FOTO REAL DESDE API UDL
                // ----------------------------
                string apiUrl = "https://api.udlonline.net/solicitudCredencialAPI/operador.php?apikey=d1756ba871088221d467ffaa80a26a4e&call=getFoto&matricula=" + matricula + "&tipo=Alumno";
                string respuestaFoto = "";

                try
                {
                    System.Net.ServicePointManager.SecurityProtocol = (System.Net.SecurityProtocolType)3072;
                    using (var webClient = new System.Net.WebClient())
                    {
                        respuestaFoto = webClient.DownloadString(apiUrl);
                    }

                    var jsonObj = serializer.DeserializeObject(respuestaFoto) as Dictionary<string, object>;
                    if (jsonObj != null && jsonObj.ContainsKey("data"))
                    {
                        alumno["imagen"] = jsonObj["data"] != null ? jsonObj["data"].ToString() : "";
                    }
                }
                catch
                {
                    alumno["imagen"] = "";
                }

                // Armamos respuesta limpia sin basura que arrastre errores antiguos
                alumno["Nombre"] = "Alumno Verificado"; // Hardcodeado temporal o quítalo si JS mapea campos específicos
                alumno["matricula"] = matricula;
                alumno["token"] = token;
                alumno["estado"] = "ok";

                return serializer.Serialize(alumno);
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\", \"estado\":\"error\"}";
            }
        }


       /* [WebMethod]
        public static string ObtenerDatosAlumno(string matricula, string id_equipo)
        {
            try
            {
                string mensaje = matricula + id_equipo;
                string token = GeneraToken(mensaje);

                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.ObtenerDatosAlumno(matricula, id_equipo, token);
                ws.Close();

                if (json.StartsWith("error"))
                    return "{\"error\":\"" + json + "\"}";

                var serializer = new JavaScriptSerializer();
                var alumno = serializer.Deserialize<Dictionary<string, object>>(json);

                // ======================================================
                // 🔥 OBTENER IMAGEN DESDE API UDL (URL DIRECTA)
                // ======================================================
                try
                {
                    string apiUrl =
                        "https://api.udlonline.net/solicitudCredencialAPI/operador.php" +
                        "?apikey=d1756ba871088221d467ffaa80a26a4e" +
                        "&call=getFoto" +
                        "&matricula=" + matricula +
                        "&tipo=Alumno";

                    System.Net.ServicePointManager.SecurityProtocol =
                        (System.Net.SecurityProtocolType)3072;

                    string respuestaFoto = new System.Net.WebClient().DownloadString(apiUrl);
                    var jsonFoto = serializer.Deserialize<Dictionary<string, object>>(respuestaFoto);

                    if (jsonFoto != null &&
                        jsonFoto.ContainsKey("data") &&
                        jsonFoto["data"] != null &&
                        !string.IsNullOrWhiteSpace(jsonFoto["data"].ToString()))
                    {
                        // ✅ URL REAL → SE PASA TAL CUAL
                        alumno["imagen"] = jsonFoto["data"].ToString().Trim();
                    }
                    else
                    {
                        alumno["imagen"] = "assets/img/Leo1.png";
                    }
                }
                catch
                {
                    alumno["imagen"] = "assets/img/Leo1.png";
                }
                // ======================================================

                return serializer.Serialize(alumno);
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }
        */


        [WebMethod]
        public static string ObtenerDatosAlumno(string matricula, string id_equipo)
        {
            try
            {
                string mensaje = matricula + id_equipo;
                string token = GeneraToken(mensaje);

                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.ObtenerDatosAlumno(matricula, id_equipo, token);
                ws.Close();

                if (json.StartsWith("error"))
                    return "{\"error\":\"" + json + "\"}";

                var serializer = new JavaScriptSerializer();
                var alumno = serializer.Deserialize<Dictionary<string, object>>(json);

                try
                {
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
                            // Limpiamos escapes y espacios
                            string fotoApi = jsonFoto["data"].ToString().Replace("\\", "").Trim();

                            // Si la URL contiene user.png, es null o está vacía, ponemos a Leo
                            if (string.IsNullOrEmpty(fotoApi) || fotoApi.ToLower() == "null" || fotoApi.ToLower().Contains("user.png"))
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

                return serializer.Serialize(alumno);
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }

        [WebMethod(EnableSession = true)]
        public static string PrestamoDeEquipo(string idEquipo, string matricula, string idAdmin)
        {
            try
            {
                // 🔒 Normaliza entradas exactamente como las usa el WS
                string idEq = (idEquipo ?? "").Trim();
                string mat = (matricula ?? "").Trim();
                string admin = (idAdmin ?? "").Trim();

                // 🔐 Token EXACTO para esta operación: idEquipo + matricula + idAdmin
                string mensaje = string.Concat(idEq, mat, admin);
                string token = GeneraToken(mensaje);
               // var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.PrestamoDeEquipo(idEq, mat, admin, token);
                ws.Close();

                if (json.StartsWith("error"))
                    return "{\"error\":\"" + json + "\"}";

                return json;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }





    }
}