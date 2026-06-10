using System;
using System.Web;
using System.Web.Services;
using System.Security.Cryptography;
using System.Text;

namespace AppUDL2
{
    public partial class agregarEq : cookiesBase
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            // Si llega aquí:
            // ✔ cookies válidas
            // ✔ usuario autenticado
            // ✔ acceso permitido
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



        [WebMethod(EnableSession = true)]
        public static string ObtenerSiguienteNoEquipo()
        {
            try
            {
                string mensaje = "";
                string token = GeneraToken(mensaje);

                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.ObtenerSiguienteNoEquipo(token);
                ws.Close();

                return json;
            }
            catch (Exception ex)
            {
                return "{\"success\": false, \"error\": \"" +
                       ex.Message.Replace("\"", "'") + "\"}";
            }
        }

        // ===============================
        // REGISTRAR NUEVO EQUIPO
        // ===============================
        [WebMethod(EnableSession = true)]
        public static string RegistrarNuevoEquipo(
            string no_equipo,
            string etq_equipo,
            string modelo,
            string no_serie,
            string id_status)
        {
            try
            {
                string correo = "";

                if (HttpContext.Current.Request.Cookies["KeyCorreoUser"] != null)
                {
                    correo = HttpUtility.UrlDecode(
                        HttpContext.Current.Request.Cookies["KeyCorreoUser"].Value
                    );
                }

                string mensaje =
                    no_equipo +
                    etq_equipo +
                    modelo +
                    no_serie +
                    id_status +
                    correo;

                string token = GeneraToken(mensaje);

                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.RegistrarNuevoEquipo(
                    no_equipo,
                    etq_equipo,
                    modelo,
                    no_serie,
                    id_status,
                    correo,
                    token
                );
                ws.Close();

                return json;
            }
            catch (Exception ex)
            {
                return "{\"success\": false, \"error\": \"" +
                       ex.Message.Replace("\"", "'") + "\"}";
            }
        }

        // ===============================
        // MOSTRAR OPCIONES STATUS
        // ===============================
        [WebMethod]
        public static string MuestraOpcionesStatus()
        {
            try
            {
                string mensaje = "";
                string token = GeneraToken(mensaje);

                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.MuestraOpcionesStatus(token);
                ws.Close();

                return json;
            }
            catch
            {
                
                return "[]";
            }
        }



    }
}
