function handleCredentialResponse(response) {

    const payload = JSON.parse(atob(response.credential.split('.')[1]));
    const nombre = payload.name || "";
    const correo = payload.email || "";
    const imagen = payload.picture || "";

    M.toast({ html: 'Verificando credenciales...', classes: 'blue' });

    $.ajax({
        type: "POST",
        url: "index.aspx/ObtenerDatosUsuario",
        data: JSON.stringify({
            Nombre: nombre,
            Correo: correo,
            ImagenUrl: imagen,
            UsuarioAutenticado: "true"
        }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (resp) {

            const data = JSON.parse(resp.d || "{}");

            if (!data.IdAdmin || data.IdAdmin === "") {
                M.toast({
                    html: 'No tienes acceso',
                    classes: 'red'
                });
                return;
            }

            M.toast({
                html: '¡Bienvenido!',
                classes: 'green'
            });

            setTimeout(() => {
                window.location.href = "menu.aspx";
            }, 500);
        },
        error: function () {
            M.toast({ html: 'Error en el servidor', classes: 'red' });
        }
    });
}
