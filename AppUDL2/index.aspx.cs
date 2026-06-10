using System;
using System.Collections.Generic;
using System.Web;
using System.Web.Services;
using System.Security.Cryptography;
using System.Text;
using System.Web.Script.Serialization;

namespace AppUDL2
{
    public partial class index : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            var ckNombre = Request.Cookies["KeyNameUser"];
            var ckCorreo = Request.Cookies["KeyCorreoUser"];
            var ckImagen = Request.Cookies["KeyImgUser"];
            var ckId = Request.Cookies["KeyIduser"];

            if (ckNombre != null && !string.IsNullOrWhiteSpace(ckNombre.Value) &&
                ckCorreo != null && !string.IsNullOrWhiteSpace(ckCorreo.Value) &&
                ckImagen != null && !string.IsNullOrWhiteSpace(ckImagen.Value) &&
                ckId != null && !string.IsNullOrWhiteSpace(ckId.Value))
            {
                Response.Redirect("menu.aspx", true);
                return;
            }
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
        public static string ObtenerDatosUsuario(
            string Nombre,
            string Correo,
            string ImagenUrl,
            string UsuarioAutenticado)
        {
            string mensaje = Nombre + Correo + ImagenUrl + UsuarioAutenticado;
            string token = GeneraToken(mensaje);

          // var ws = new ServiceReference1.WebService1SoapClient("WebService1Soap");

           var ws = new referencesUDL.WebService1SoapClient();

            string json = ws.ObtenerDatosUsuario(
                Nombre, Correo, ImagenUrl, UsuarioAutenticado, token);
            ws.Close();

            var datos = new JavaScriptSerializer()
                .Deserialize<Dictionary<string, object>>(json);

            HttpCookie ckNombre = new HttpCookie("KeyNameUser", Nombre);
            HttpCookie ckCorreo = new HttpCookie("KeyCorreoUser", Correo);
            HttpCookie ckImagen = new HttpCookie("KeyImgUser", ImagenUrl);
            HttpCookie ckId = new HttpCookie(
                "KeyIduser",
                datos.ContainsKey("IdAdmin") ? datos["IdAdmin"].ToString() : ""
            );

            ckNombre.Path = "/";
            ckCorreo.Path = "/";
            ckImagen.Path = "/";
            ckId.Path = "/";

            ckNombre.Expires = DateTime.Now.AddHours(1);
            ckCorreo.Expires = DateTime.Now.AddHours(1);
            ckImagen.Expires = DateTime.Now.AddHours(1);
            ckId.Expires = DateTime.Now.AddHours(1);

            HttpContext.Current.Response.Cookies.Add(ckNombre);
            HttpContext.Current.Response.Cookies.Add(ckCorreo);
            HttpContext.Current.Response.Cookies.Add(ckImagen);
            HttpContext.Current.Response.Cookies.Add(ckId);

            return json;
        }
    }
}
