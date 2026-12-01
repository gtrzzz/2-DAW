<?php
/*
 * UT4 - Actividad 8 (obligatoria)
 * Autor: Iván Gutiérrez Mateos
 * Recibe el formulario y comprueba el token recibido con el de la sesión.
 */
session_start();

$recibido = isset($_POST['token']) ? $_POST['token'] : '';
$sesion   = isset($_SESSION['token']) ? $_SESSION['token'] : '';
$nombre   = isset($_POST['nombre']) ? htmlspecialchars($_POST['nombre']) : '';
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Resultado del envío</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<div id="bloque">
    <h1>Resultado del envío</h1>
    <div class="info">
        <strong>Token en la sesión:</strong><br><?php echo $sesion !== '' ? $sesion : '(ninguno)'; ?><br><br>
        <strong>Token recibido en el formulario:</strong><br><?php echo $recibido !== '' ? htmlspecialchars($recibido) : '(vacío)'; ?>
    </div>
    <?php
    if ($recibido === '') {
        echo '<p class="error">No existe token para este envío.</p>';
    } elseif ($sesion !== '' && hash_equals($sesion, $recibido)) {
        echo '<p class="ok">Hola ' . $nombre . ', tienes permiso de entrada.</p>';
    } else {
        echo '<p class="error">Has intentado acceder sin cumplir con el token.</p>';
    }
    ?>
    <p><a class="btn" href="formulario.php">Volver</a></p>
</div>
<footer>Iván Gutiérrez Mateos · UT4 Actividad 8</footer>
</body>
</html>
