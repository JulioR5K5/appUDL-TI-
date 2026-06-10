//EliminarEq.aspx.cs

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


    [ScriptService]
    public partial class EliminarEq : cookiesBase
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



        [WebMethod(EnableSession = true)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static List<Dictionary<string, string>> extraerEqParaEliminacion()

        {
            var lista = new List<Dictionary<string, string>>();

            try
            {
                var context = HttpContext.Current;
                string nombreAdmin = "";
                string correo = "";

                if (context.Request.Cookies["KeyNameUser"] != null)
                    nombreAdmin = HttpUtility.UrlDecode(context.Request.Cookies["KeyNameUser"].Value);

                if (context.Request.Cookies["KeyCorreoUser"] != null)
                    correo = HttpUtility.UrlDecode(context.Request.Cookies["KeyCorreoUser"].Value);

                string mensaje = nombreAdmin + correo;
                string token = GeneraToken(mensaje);

                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.extraerEqParaEliminacion(nombreAdmin, correo, token);
                ws.Close();

                var serializer = new JavaScriptSerializer();
                lista = serializer.Deserialize<List<Dictionary<string, string>>>(json);

                return lista;
            }
            catch (Exception ex)
            {
                lista.Clear();
                lista.Add(new Dictionary<string, string> { { "error", ex.Message } });
                return lista;
            }
        }




        [WebMethod(EnableSession = true)]
        public static string ElimincaciondeEquipo(int id_equipo)
        {
            try
            {
                // 🔹 Obtener correo desde la cookie y decodificarlo
                var context = HttpContext.Current;
                string correo = "";

                if (context.Request.Cookies["KeyCorreoUser"] != null)
                    correo = HttpUtility.UrlDecode(context.Request.Cookies["KeyCorreoUser"].Value);

                // 🔹 Generar token con el formato que espera el WS del profesor
                string mensaje = id_equipo.ToString() + correo;
                string token = GeneraToken(mensaje);

                // 🔹 Consumir el WebService remoto del profesor
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
               var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.ElimincaciondeEquipo(id_equipo, correo, token);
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