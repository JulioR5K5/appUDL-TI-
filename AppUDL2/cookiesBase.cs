using System;
using System.Web;

namespace AppUDL2
{
    public class cookiesBase : System.Web.UI.Page
    {
        protected override void OnLoad(EventArgs e)
        {
            var ckNombre = Request.Cookies["KeyNameUser"];
            var ckCorreo = Request.Cookies["KeyCorreoUser"];
            var ckImagen = Request.Cookies["KeyImgUser"];
            var ckId = Request.Cookies["KeyIduser"];

            bool autenticado =
                ckNombre != null && !string.IsNullOrWhiteSpace(ckNombre.Value) &&
                ckCorreo != null && !string.IsNullOrWhiteSpace(ckCorreo.Value) &&
                ckImagen != null && !string.IsNullOrWhiteSpace(ckImagen.Value) &&
                ckId != null && !string.IsNullOrWhiteSpace(ckId.Value);

            if (!autenticado)
            {
                Response.Redirect("index.aspx", true);
                return;
            }

            base.OnLoad(e);
        }
    }
}
