<?php
/*
 * UT4 - Actividad 7 (obligatoria)
 * Autor: Iván Gutiérrez Mateos
 * Usuarios autorizados en la web.
 */
$usuarios = array(
    array('nombre' => 'admin',      'clave' => '1234'),
    array('nombre' => 'suscriptor', 'clave' => '1234'),
    array('nombre' => 'editor',     'clave' => '1234')
);

/**
 * Comprueba el usuario y la clave contra el array de usuarios.
 * Devuelve el nombre del usuario si es correcto o false si no lo es.
 */
function comprobar_usuario($nombre, $clave, $usuarios)
{
    foreach ($usuarios as $u) {
        if ($u['nombre'] === $nombre && $u['clave'] === $clave) {
            return $u['nombre'];
        }
    }
    return false;
}
