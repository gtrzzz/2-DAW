<?php
/*
 * UT4 - Actividad 6 (obligatoria)
 * Autor: Iván Gutiérrez Mateos
 * Página de bienvenida que lee el nombre guardado en la cookie "nombre".
 */
// Si existe la cookie se guarda su valor en $nombre; si no, $nombre vale null
$nombre = (isset($_COOKIE['nombre'])) ? $_COOKIE['nombre'] : null;
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Página de bienvenida</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<div id="bloque">
    <?php if ($nombre) { ?>
        <h1>PROBANDO COOKIE</h1>
        <h2>Bienvenido/a <?php echo htmlspecialchars($nombre); ?></h2>
        <p>¿Qué quieres hacer?</p>
        <p>
            <a class="btn" href="pages/guardar_nombre.php">Cambiar mi nombre</a>
            <a class="btn rojo" href="pages/eliminar_nombre.php">Eliminar mi nombre</a>
        </p>
    <?php } else { ?>
        <h1>Bienvenido/a usuario desconocido</h1>
        <p><a class="btn" href="pages/guardar_nombre.php">Seleccionar un nombre para identificarme</a></p>
    <?php } ?>
</div>
<footer>Iván Gutiérrez Mateos · UT4 Actividad 6</footer>
</body>
</html>
