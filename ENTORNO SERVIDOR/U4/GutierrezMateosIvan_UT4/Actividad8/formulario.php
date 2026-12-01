<?php
/*
 * UT4 - Actividad 8 (obligatoria)
 * Autor: Iván Gutiérrez Mateos
 * Muestra el token generado y tres formularios:
 *   - con el token correcto en un campo hidden
 *   - sin token
 *   - con un token falsificado
 */
session_start();
if (!isset($_SESSION['token'])) {
    // Si no hay token en la sesión se genera pasando por index.php
    header('Location: index.php');
    exit;
}
$token = $_SESSION['token'];
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Probando tokens</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<div id="bloque">
    <h1>Probando tokens</h1>
    <div class="info">
        <strong>ID de sesión:</strong> <?php echo session_id(); ?><br>
        <strong>Token generado (<?php echo $_SESSION['token_hora']; ?>):</strong><br>
        <?php echo $token; ?>
    </div>
    <p><a href="index.php">Generar un token nuevo</a></p>

    <h2>Formulario con permiso</h2>
    <form method="POST" action="envio.php">
        <label>Nombre: </label><input type="text" name="nombre">
        <input type="hidden" name="token" value="<?php echo $token; ?>">
        <input type="submit" value="enviar">
    </form>

    <h2>Formulario sin permiso (sin token)</h2>
    <form method="POST" action="envio.php">
        <label>Nombre: </label><input type="text" name="nombre">
        <input type="submit" value="enviar">
    </form>

    <h2>Formulario con token falsificado</h2>
    <form method="POST" action="envio.php">
        <label>Nombre: </label><input type="text" name="nombre">
        <input type="hidden" name="token" value="<?php echo hash('sha256', 'token-falso'); ?>">
        <input type="submit" value="enviar">
    </form>
</div>
<footer>Iván Gutiérrez Mateos · UT4 Actividad 8</footer>
</body>
</html>
