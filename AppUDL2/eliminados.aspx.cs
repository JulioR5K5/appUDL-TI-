//eliminados.aspx.cs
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
    public partial class eliminados : cookiesBase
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
        public static string ObtenerEquiposEliminados()
        {
            try
            {
                string mensaje = "";
                string token = GeneraToken(mensaje);

                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.ObtenerEquiposEliminados(token);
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




        [WebMethod]
        public static string ObtenerDatosEquipoEliminado(int id_equipo)
        {
            try
            {
                string mensaje = id_equipo.ToString();
                string token = GeneraToken(mensaje);

                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.ObtenerDatosEquipoEliminado(id_equipo, token);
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