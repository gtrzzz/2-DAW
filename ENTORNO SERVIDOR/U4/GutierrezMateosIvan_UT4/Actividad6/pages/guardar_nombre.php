<?php
/*
 * UT4 - Actividad 6 (obligatoria)
 * Autor: Iván Gutiérrez Mateos
 * Crea o modifica la cookie "nombre" (1 día de duración, path "/").
 */
$nombre = (isset($_COOKIE['nombre'])) ? $_COOKIE['nombre'] : null;

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $nombre = trim($_POST['nombre']);
    setcookie('nombre', $nombre, time() + 86400, '/');
    header('Location: ../index.php');
    exit;
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Guardar nombre</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<div id="bloque">
    <h1>Guardo la cookie</h1>
    <form method="post" action="guardar_nombre.php">
        <label>Teclea nombre a guardar:</label>
        <input type="text" name="nombre" value="<?php echo htmlspecialchars((string) $nombre); ?>" required="required">
        <input type="submit" value="Guardar">
        <a href="../index.php">Volver</a>
    </form>
</div>
<footer>Iván Gutiérrez Mateos · UT4 Actividad 6</footer>
</body>
</html>
