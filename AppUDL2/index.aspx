<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="index.aspx.cs" Inherits="AppUDL2.index" %>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login</title>

    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/css/materialize.min.css">

    <link rel="stylesheet" href="css/K1_styles.css">
</head>
<body>

<nav>
    <div class="nav-wrapper black">
        <a href="#!" class="brand-logo" style="margin-left: 8px;">
            <img src="assets/img/Logo.png" class="responsive-img" alt="">
        </a>
        <ul class="right hide-on-med-and-down">
            <li style="margin-right: 8px;">
                <img src="assets/img/Logo.png" alt="">
            </li>
        </ul>
    </div>
</nav>

<section class="login-container">
    <div class="container">
        <div class="row">
            <div class="col s12 m6 offset-m3 login-box">
                <div class="login-logo">
                    <img src="assets/img/LogUDL.png" alt="Logo UDL">
                </div>
                <h5>Inicia sesión</h5>

                <div id="g_id_onload"                    
                 data-client_id="426830419057-hnvrhj4h2264cqj7gtqfpnj9flrtsot5.apps.googleusercontent.com"
                     data-auto_prompt="false"
                     data-callback="handleCredentialResponse">
                     <!--data-client_id="426830419057-lqnk8uvpve932q60o7v7mdthshgpm04n.apps.googleusercontent.com"
                     
                     426830419057-hnvrhj4h2264cqj7gtqfpnj9flrtsot5.apps.googleusercontent.com-->

                </div>

                <div class="g_id_signin"
                     data-type="standard"
                     data-shape="rectangular"
                     data-theme="filled_black"
                     data-text="continue_with"
                     data-size="large">
                </div>

            </div>
        </div>
    </div>
</section>

<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>

<script src="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/js/materialize.min.js"></script>

<script src="https://accounts.google.com/gsi/client" async defer></script>

<script src="js/login.js"></script>


</body>
</html>
