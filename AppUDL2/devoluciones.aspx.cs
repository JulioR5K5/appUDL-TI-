//devoluciones.aspx.cs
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
    public partial class devoluciones : cookiesBase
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


        //Devoluciones generales 

       /* [WebMethod]
        public static string AlumnosConEquiposAsignados()
        {
            try
            {
                string mensaje = "";
                string token = GeneraToken(mensaje);

                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient(); 
                string json = ws.AlumnosConEquiposAsignados(token);
                ws.Close();

                if (json.StartsWith("error"))
                    return "{\"error\":\"" + json + "\"}";

                var serializer = new JavaScriptSerializer();
                var lista = serializer.Deserialize<List<Dictionary<string, object>>>(json);

                // 🔥 Agregar foto real a cada alumno
                foreach (var alumno in lista)
                {
                    try
                    {
                        string matricula = alumno["matricula"].ToString().Trim();

                        string apiUrl =
                            "https://api.udlonline.net/solicitudCredencialAPI/operador.php?apikey=d1756ba871088221d467ffaa80a26a4e&call=getFoto&matricula="
                            + matricula +
                            "&tipo=Alumno";

                        System.Net.ServicePointManager.SecurityProtocol =
                            (System.Net.SecurityProtocolType)3072;

                        string respuestaFoto = new System.Net.WebClient().DownloadString(apiUrl);

                        var jsonFoto = serializer.Deserialize<Dictionary<string, object>>(respuestaFoto);

                        string foto = "";

                        if (jsonFoto != null && jsonFoto.ContainsKey("data") && jsonFoto["data"] != null)
                        {
                            foto = jsonFoto["data"].ToString();
                        }

                        if (!string.IsNullOrEmpty(foto))
                        {
                            alumno["imagen"] = foto;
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
                }

                return serializer.Serialize(lista);
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }*/

        [WebMethod]
        public static string AlumnosConEquiposAsignados()
        {
            try
            {
                string mensaje = "";
                string token = GeneraToken(mensaje);

                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.AlumnosConEquiposAsignados(token);
                ws.Close();

                if (json.StartsWith("error"))
                    return "{\"error\":\"" + json + "\"}";

                var serializer = new JavaScriptSerializer();
                serializer.MaxJsonLength = int.MaxValue; // Aseguramos capacidad para listas largas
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
                                // Limpiamos escapes de la URL y quitamos espacios
                                string fotoApi = jsonFoto["data"].ToString().Replace("\\", "").Trim();

                                // Validación: si es nulo, vacío o es la imagen genérica 'user.png'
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
                        // Ante cualquier error de API o conexión, asignamos imagen por defecto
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


       /* [WebMethod]
        public static string ObtenerDatosCompletosPorMatricula(string matricula)
        {
            try
            {
                // ============================
                // 1) SACAR CORREO DE COOKIE
                // ============================
                string correoReal = "";
                var request = HttpContext.Current.Request;

                if (request.Cookies["KeyCorreoUser"] != null)
                    correoReal = HttpUtility.UrlDecode(request.Cookies["KeyCorreoUser"].Value);

                if (string.IsNullOrWhiteSpace(correoReal))
                    return "{\"error\":\"No se encontró el correo del administrador.\"}";

                // ============================
                // 2) TOKEN (matricula + correo)
                // ============================
                string mensaje = matricula + correoReal;
                string token = GeneraToken(mensaje);

                // ============================
                // 3) LLAMAR AL WS REMOTO (3 PARAMS)
                // ============================
               
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient(); 
                string json = ws.ObtenerDatosCompletosPorMatricula(matricula, correoReal, token);
                ws.Close();

                if (json.StartsWith("error"))
                    return "{\"error\":\"" + json + "\"}";


                var serializer = new JavaScriptSerializer();
                var alumno = serializer.Deserialize<Dictionary<string, object>>(json);

                string apiUrl =
                    "https://api.udlonline.net/solicitudCredencialAPI/operador.php" +
                    "?apikey=d1756ba871088221d467ffaa80a26a4e" +
                    "&call=getFoto" +
                    "&matricula=" + matricula +
                    "&tipo=Alumno";

                try
                {
                    System.Net.ServicePointManager.SecurityProtocol = (System.Net.SecurityProtocolType)3072;

                    string respuestaFoto = new System.Net.WebClient().DownloadString(apiUrl);

                    var jsonObj = serializer.DeserializeObject(respuestaFoto) as Dictionary<string, object>;

                    if (jsonObj != null && jsonObj.ContainsKey("data"))
                    {
                        string foto = jsonObj["data"] != null ? jsonObj["data"].ToString() : "";
                        if (!string.IsNullOrEmpty(foto))
                            alumno["imagen"] = foto;
                    }
                }
                catch
                {
                    alumno["imagen"] = ""; // igual que tú
                }

                return serializer.Serialize(alumno);
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }*/


        [WebMethod]
        public static string ObtenerDatosCompletosPorMatricula(string matricula)
        {
            try
            {
                // 1) SACAR CORREO DE COOKIE
                string correoReal = "";
                var request = HttpContext.Current.Request;

                if (request.Cookies["KeyCorreoUser"] != null)
                    correoReal = HttpUtility.UrlDecode(request.Cookies["KeyCorreoUser"].Value);

                if (string.IsNullOrWhiteSpace(correoReal))
                    return "{\"error\":\"No se encontró el correo del administrador.\"}";

                // 2) TOKEN (matricula + correo)
                string mensaje = matricula + correoReal;
                string token = GeneraToken(mensaje);

                // 3) LLAMAR AL WS REMOTO
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.ObtenerDatosCompletosPorMatricula(matricula, correoReal, token);
                ws.Close();

                if (json.StartsWith("error"))
                    return "{\"error\":\"" + json + "\"}";

                var serializer = new JavaScriptSerializer();
                var alumno = serializer.Deserialize<Dictionary<string, object>>(json);

                // 🔥 VALIDACIÓN DE FOTO (SOLUCIÓN LEO1)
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
        public static string IngresarRegistroDevolucion(string idAdmin, string idAlumno, string idEquipo)
        {
            try
            {

                string mensaje = idAdmin + idAlumno + idEquipo;
                string token = GeneraToken(mensaje);  

                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
               var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.IngresarRegistroDevolucion(idAdmin, idAlumno, idEquipo, token);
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


        //Terminan devoluciones generales

        //////////////////////////////////////////////////////////////////////
        //////////////////////////////////////////////////////////////////////
        //////////////////////////////////////////////////////////////////////



        //Devolucion por matricula

      /*  [WebMethod]
        public static string devolucionPorTabsMuestraModal(string matricula)
        {
            try
            {
                string correoReal = "";
                var request = HttpContext.Current.Request;

                if (request.Cookies["KeyCorreoUser"] != null)
                    correoReal = HttpUtility.UrlDecode(request.Cookies["KeyCorreoUser"].Value);

                if (string.IsNullOrWhiteSpace(correoReal))
                    return "{\"error\":\"No se encontró el correo del administrador.\"}";

                string mensaje = matricula + correoReal;
                string tokenServer = GeneraToken(mensaje);

                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.devolucionPorTabsMuestraModal(matricula, correoReal, tokenServer);
                ws.Close();

                if (json.StartsWith("error"))
                    return "{\"error\":\"" + json + "\"}";

                var serializer = new JavaScriptSerializer();
                var resultado = serializer.Deserialize<Dictionary<string, object>>(json);


                // ======================================================
                // 🔥 APLICAR FOTO REAL UDL EXACTAMENTE IGUAL QUE LAS OTRAS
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

                    string foto = "";

                    if (jsonFoto != null &&
                        jsonFoto.ContainsKey("data") &&
                        jsonFoto["data"] != null)
                    {
                        foto = jsonFoto["data"].ToString();
                    }

                    if (!string.IsNullOrEmpty(foto))
                        resultado["imagen"] = foto;
                    else
                        resultado["imagen"] = "assets/img/Leo1.png";
                }
                catch
                {
                    resultado["imagen"] = "assets/img/Leo1.png";
                }
                // ======================================================

                return serializer.Serialize(resultado);
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }*/

        [WebMethod]
        public static string devolucionPorTabsMuestraModal(string matricula)
        {
            try
            {
                string correoReal = "";
                var request = HttpContext.Current.Request;

                if (request.Cookies["KeyCorreoUser"] != null)
                    correoReal = HttpUtility.UrlDecode(request.Cookies["KeyCorreoUser"].Value);

                if (string.IsNullOrWhiteSpace(correoReal))
                    return "{\"error\":\"No se encontró el correo del administrador.\"}";

                string mensaje = matricula + correoReal;
                string tokenServer = GeneraToken(mensaje);

                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.devolucionPorTabsMuestraModal(matricula, correoReal, tokenServer);
                ws.Close();

                if (json.StartsWith("error"))
                    return "{\"error\":\"" + json + "\"}";

                var serializer = new JavaScriptSerializer();
                var resultado = serializer.Deserialize<Dictionary<string, object>>(json);

                // ======================================================
                // 🔥 VALIDACIÓN DE FOTO (SOLUCIÓN LEO1)
                // ======================================================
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

                            // Si es null, vacío o la imagen genérica de usuario, ponemos a Leo
                            if (string.IsNullOrEmpty(fotoApi) || fotoApi.ToLower() == "null" || fotoApi.ToLower().Contains("user.png"))
                            {
                                resultado["imagen"] = "assets/img/Leo1.png";
                            }
                            else
                            {
                                resultado["imagen"] = fotoApi;
                            }
                        }
                        else
                        {
                            resultado["imagen"] = "assets/img/Leo1.png";
                        }
                    }
                }
                catch
                {
                    resultado["imagen"] = "assets/img/Leo1.png";
                }
                // ======================================================

                return serializer.Serialize(resultado);
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }


        //Terminan  devoluciones por matricula 


    }
}