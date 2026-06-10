using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using System.Web.UI;
using System.Security.Cryptography;
using System.Web.UI.WebControls;
using System.Text;

namespace AppUDL2
{
    public partial class ajustesEq : cookiesBase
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
        public static string obtenerEquiposConfiguracion()
        {
            try
            {
                string mensaje = ""; 
                string token = GeneraToken(mensaje);

                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.obtenerEquiposConfiguracion(token);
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


        [WebMethod(EnableSession = true)]
        public static string obtenerDatosEquipoCompleto(int id_equipo)
        {
            try
            {
                // 🔹 Obtener cookies
                var context = HttpContext.Current;
                string nombreAdmin = "";
                string correo = "";

                if (context.Request.Cookies["KeyNameUser"] != null)
                    nombreAdmin = context.Request.Cookies["KeyNameUser"].Value;

                if (context.Request.Cookies["KeyCorreoUser"] != null)
                    correo = context.Request.Cookies["KeyCorreoUser"].Value;

                // 🔹 Construir mensaje y generar token
                string mensaje = id_equipo + nombreAdmin + correo;
                string token = GeneraToken(mensaje);

                // 🔹 Consumir el WS remoto
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.obtenerDatosEquipoCompleto(id_equipo, nombreAdmin, correo, token);
                ws.Close();

                // 🔹 Manejo de error remoto
                if (json.StartsWith("error"))
                    return "{\"error\":\"" + json + "\"}";

                return json;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }


        [WebMethod(EnableSession = true)]
        public static string CambiarStatusEquipo(int id_equipo, int id_status)
        {
            try
            {
                var context = HttpContext.Current;
                string correo = "";

                if (context.Request.Cookies["KeyCorreoUser"] != null)
                    correo = HttpUtility.UrlDecode(context.Request.Cookies["KeyCorreoUser"].Value);

                // 🔹 Construir mensaje y token
                string mensaje = id_equipo + id_status + correo;
                string token = GeneraToken(mensaje);

                // 🔥 AGREGAR DEBUG
                string debug = "=== DEPURACIÓN PROXY ===\n" +
                               "id_equipo: " + id_equipo + "\n" +
                               "id_status: " + id_status + "\n" +
                               "correo (cookie): '" + correo + "'\n" +
                               "mensaje: '" + mensaje + "'\n" +
                               "token generado: " + token + "\n" +
                               "========================\n\n";

                // 🔹 Consumir WebService del profesor
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.CambiarStatusEquipo(id_equipo, id_status, correo, token);
                ws.Close();

                if (json.StartsWith("error"))
                    return debug + "{\"error\":\"" + json + "\"}";

                return debug + json;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }


        [WebMethod(EnableSession = true)]
        public static string ActualizarInformaciondelEquipo(
            int id_equipo,
            string etq_equipo,
            string modelo,
            string no_serie)
        {
            try
            {
                // 🔹 Obtener correo desde cookies
                var context = HttpContext.Current;
                string correo = "";

                if (context.Request.Cookies["KeyCorreoUser"] != null)
                    correo = HttpUtility.UrlDecode(
                        context.Request.Cookies["KeyCorreoUser"].Value
                    );

                // 🔐 
                string mensaje = id_equipo + etq_equipo + modelo + no_serie + correo;
                string token = GeneraToken(mensaje);

                // 🌐 Consumir WebService 
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.ActualizarInformaciondelEquipo(
                    id_equipo,
                    etq_equipo,
                    modelo,
                    no_serie,
                    correo,
                    token
                );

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







        [WebMethod(EnableSession = true)]
        public static string ObtenerHistorialEquipo(int id_equipo)
        {
            try
            {
                // 🔹 Construir mensaje y generar token
                string mensaje = id_equipo.ToString();
                string token = GeneraToken(mensaje);

               
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.ObtenerHistorialEquipo(id_equipo, token);
                ws.Close();

                // 🔹 Manejo de error remoto
                if (json.StartsWith("error"))
                    return "{\"error\":\"" + json + "\"}";

                return json;
            }
            catch (Exception ex)
            {
                return "{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}";
            }
        }



        [WebMethod(EnableSession = true)]
        public static string BuscarHistorialEquipoPorFechas(int id_equipo, string fechaInicio, string fechaFin)
        {
            try
            {
                // 🔹 Construir mensaje y generar token
                string mensaje = id_equipo + fechaInicio + fechaFin;
                string token = GeneraToken(mensaje);

                
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.BuscarHistorialEquipoPorFechas(id_equipo, fechaInicio, fechaFin, token);
                ws.Close();

                // 🔹 Manejo de errores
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