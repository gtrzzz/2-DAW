<?php
/*
 * UT4 - Actividad 8 (obligatoria)
 * Autor: Iván Gutiérrez Mateos
 * Crea la sesión, genera el token CSRF y lo guarda en la sesión.
 */
session_start();

$hora       = date('H:i');
$session_id = session_id();
// Token = hash SHA-256 de la hora + el id de sesión
$token = hash('sha256', $hora . $session_id);

$_SESSION['token']      = $token;
$_SESSION['token_hora'] = date('H:i:s');

header('Location: formulario.php');
exit;
