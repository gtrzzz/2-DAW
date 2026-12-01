<?php
/*
 * UT4 - Actividad 7 (obligatoria)
 * Autor: Iván Gutiérrez Mateos
 * Página principal: solo accesible si se ha hecho login.
 * Además muestra dónde está el fichero de sesión y su contenido.
 */
session_start();
if (!isset($_SESSION['usuario'])) {
    header('Location: sesiones_login.php?redirigido=true');
    exit;
}

$id      = session_id();
$ruta    = session_save_path() ?: sys_get_temp_dir();
$fichero = rtrim($ruta, '/\\') . DIRECTORY_SEPARATOR . 'sess_' . $id;
$contenido = is_file($fichero) ? file_get_contents($fichero) : '(el fichero todavía no existe)';
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Página principal</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<div id="bloque">
    <h1>Página principal</h1>
    <p class="ok">Bienvenido/a <strong><?php echo htmlspecialchars($_SESSION['usuario']); ?></strong>
        (login a las <?php echo $_SESSION['hora_login']; ?>)</p>

    <h2>Datos de la sesión</h2>
    <div class="info">
        <strong>Nombre de la cookie:</strong> <?php echo session_name(); ?><br>
        <strong>ID de sesión:</strong> <?php echo $id; ?><br>
        <strong>session.save_path:</strong> <?php echo htmlspecialchars($ruta); ?><br>
        <strong>Fichero:</strong> sess_<?php echo $id; ?>
    </div>
    <h2>Contenido del fichero de sesión</h2>
    <pre><?php echo htmlspecialchars($contenido); ?></pre>

    <p><a class="btn rojo" href="sesiones_logout.php">Salir</a></p>
</div>
<footer>Iván Gutiérrez Mateos · UT4 Actividad 7</footer>
</body>
</html>
