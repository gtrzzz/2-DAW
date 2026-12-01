<?php
/*
 * UT4 - Actividad 7 (obligatoria)
 * Autor: Iván Gutiérrez Mateos
 * Formulario de login. Si el usuario es correcto se crea la sesión.
 */
require 'usuarios.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $usuario = $_POST['usuario'];
    $clave   = $_POST['clave'];
    $usu = comprobar_usuario($usuario, $clave, $usuarios);
    if ($usu === false) {
        $err = true;
    } else {
        // Login correcto: se crea la sesión (y su fichero sess_<ID> en disco)
        session_start();
        $_SESSION['usuario'] = $usu;
        $_SESSION['hora_login'] = date('H:i:s');
        header('Location: sesiones_principal.php');
        exit;
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Formulario de login</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<div id="bloque">
    <h1>Formulario de login</h1>
    <?php
    if (isset($_GET['redirigido'])) {
        echo '<p class="error">Haga login para continuar</p>';
    }
    if (isset($_GET['logout'])) {
        echo '<p class="ok">Sesión cerrada correctamente</p>';
    }
    if (isset($err) and $err == true) {
        echo '<p class="error">Revise usuario y contraseña</p>';
    }
    ?>
    <form method="POST" action="<?php echo htmlspecialchars($_SERVER['PHP_SELF']); ?>">
        <p>
            <label for="usuario">Usuario</label><br>
            <input value="<?php if (isset($usuario)) echo htmlspecialchars($usuario); ?>"
                   id="usuario" name="usuario" type="text">
        </p>
        <p>
            <label for="clave">Clave</label><br>
            <input id="clave" name="clave" type="password">
        </p>
        <input type="submit" value="Entrar">
    </form>
    <p class="info">Usuarios: admin, suscriptor, editor (clave 1234)</p>
</div>
<footer>Iván Gutiérrez Mateos · UT4 Actividad 7</footer>
</body>
</html>
