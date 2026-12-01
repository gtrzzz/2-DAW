<?php
/*
 * UT4 - Actividad 7 (obligatoria)
 * Autor: Iván Gutiérrez Mateos
 * Cierra la sesión: no basta con session_destroy(), también hay que
 * vaciar las variables de sesión y borrar la cookie del navegador.
 */
session_start();

// 1) Se vacían las variables de sesión
$_SESSION = array();

// 2) Se borra la cookie de sesión (PHPSESSID) en el cliente
if (ini_get('session.use_cookies')) {
    $p = session_get_cookie_params();
    setcookie(session_name(), '', time() - 42000, $p['path'], $p['domain'], $p['secure'], $p['httponly']);
}

// 3) Se destruye la sesión: PHP elimina el fichero sess_<ID> del disco
session_destroy();

header('Location: sesiones_login.php?logout=1');
exit;
