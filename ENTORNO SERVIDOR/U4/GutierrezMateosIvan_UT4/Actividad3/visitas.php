<?php
/*
 * UT4 - Actividad 3 (obligatoria)
 * Autor: Iván Gutiérrez Mateos
 * Contador de visitas con una cookie y vínculo para borrarla.
 */
if (!isset($_COOKIE['visitas'])) {
    // Primera visita: se crea la cookie con valor 1 y duración de un día
    setcookie('visitas', '1', time() + 3600 * 24, '/');
    $mensaje = "Bienvenido/a por primera vez a esta página.";
} else {
    // El valor de la cookie es una cadena: se transforma a entero
    $visitas = (int) $_COOKIE['visitas'];
    $visitas++;
    setcookie('visitas', (string) $visitas, time() + 3600 * 24, '/');
    $mensaje = "Has visitado esta página $visitas veces.";
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Contar visitas</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<div id="bloque">
    <h1>Contador de visitas</h1>
    <?php if (isset($_GET['borrada'])) { ?>
        <p class="ok">La cookie se ha borrado. El contador vuelve a empezar.</p>
    <?php } ?>
    <p><?php echo $mensaje; ?></p>
    <p>
        <a class="btn" href="visitas.php">Recargar</a>
        <a class="btn rojo" href="borrar_cookie.php">Borrar cookie</a>
    </p>
</div>
<footer>Iván Gutiérrez Mateos · UT4 Actividad 3</footer>
</body>
</html>
