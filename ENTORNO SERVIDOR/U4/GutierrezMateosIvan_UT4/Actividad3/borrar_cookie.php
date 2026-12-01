<?php
/*
 * UT4 - Actividad 3 (obligatoria)
 * Autor: Iván Gutiérrez Mateos
 * Borra la cookie "visitas" poniendo una fecha de caducidad pasada
 * (con el mismo path con el que se creó) y vuelve al contador.
 */
setcookie('visitas', '', time() - 3600 * 24, '/');
header('Location: visitas.php?borrada=1');
exit;
