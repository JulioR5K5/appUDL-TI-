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
    public partial class analisis : cookiesBase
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
        public static string generarDatosParaGraficas()
        {
            try
            {
                
                
                string mensaje = "";
                string token = GeneraToken(mensaje);

                // 🔹 Consumir el WebService remoto del profesor
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.generarDatosParaGraficas(token);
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


        [WebMethod]
        public static string alumnosConmasPrestamos()
        {
            try
            {
                // 🔹 Generar token (el WS del profesor no requiere parámetros adicionales)
                string mensaje = "";
                string token = GeneraToken(mensaje);

               
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.alumnosConmasPrestamos(token);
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








        [WebMethod]
        public static string alumnosConmasPrestamosFiltro(string fechaInicio, string fechaFin)
        {
            try
            {
                
                string mensaje = fechaInicio + fechaFin;
                string token = GeneraToken(mensaje);

                
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.alumnosConmasPrestamosFiltro(fechaInicio, fechaFin, token);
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






        [WebMethod]
        public static string equiposMasPrestados()
        {
            try
            {
                
                string mensaje = "";
                string token = GeneraToken(mensaje);

               
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.equiposMasPrestados(token);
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









        [WebMethod]
        public static string equiposMasPrestadosFiltro(string fechaInicio, string fechaFin)
        {
            try
            {
                // 🔹 Generar token con las fechas concatenadas
                string mensaje = fechaInicio + fechaFin;
                string token = GeneraToken(mensaje);

                
               //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.equiposMasPrestadosFiltro(fechaInicio, fechaFin, token);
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






        [WebMethod]
        public static string tiempoUsoEquipos()
        {
            try
            {
                // 🔹 Generar token (mensaje vacío)
                string mensaje = "";
                string token = GeneraToken(mensaje);

                // 🔹 Consumir WebService remoto del profesor
               //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.tiempoUsoEquipos(token);
                ws.Close();

                // 🔹 Validación de error
                if (string.IsNullOrWhiteSpace(json))
                    return "[]";

                if (json.StartsWith("error", StringComparison.OrdinalIgnoreCase))
                    return "[]";

                // 🔹 Devolver la respuesta tal cual
                return json;
            }
            catch (Exception ex)
            {
                // 🔹 Si hay error, se devuelve arreglo vacío
                return "[]";
            }
        }







        [WebMethod]
        public static string tiempoUsoEquiposFiltrado(string equipoFiltro, string fechaInicio, string fechaFin)
        {
            try
            {
                // 🔹 Asegurar que los parámetros no sean nulos
                equipoFiltro = equipoFiltro ?? "";
                fechaInicio = fechaInicio ?? "";
                fechaFin = fechaFin ?? "";

                // 🔹 Generar token con la concatenación EXACTA del flujo original
                string mensaje = equipoFiltro + fechaInicio + fechaFin;
                string token = GeneraToken(mensaje);

                // 🔹 Consumir el WebService remoto del profesor
                //var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");
                var ws = new referencesUDL.WebService1SoapClient();
                string json = ws.tiempoUsoEquiposFiltrado(equipoFiltro, fechaInicio, fechaFin, token);
                ws.Close();

                // 🔹 Validación de error
                if (string.IsNullOrWhiteSpace(json))
                    return "[]";

                if (json.StartsWith("error", StringComparison.OrdinalIgnoreCase))
                    return "[]";

                // 🔹 Devolver la respuesta tal cual
                return json;
            }
            catch (Exception ex)
            {
                // 🔹 Si algo falla, se devuelve arreglo vacío
                return "[]";
            }
        }



    }
}