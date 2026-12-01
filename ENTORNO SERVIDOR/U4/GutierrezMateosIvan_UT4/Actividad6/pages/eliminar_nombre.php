<?php
/*
 * UT4 - Actividad 6 (obligatoria)
 * Autor: Iván Gutiérrez Mateos
 * Elimina la cookie "nombre" forzando su vencimiento (se resta un día).
 */
if (isset($_COOKIE['nombre'])) {
    setcookie('nombre', '', time() - 86400, '/');
}
header('Location: ../index.php');
exit;
