# Despliegue · Unidad 2 · Tarea 1: hosts virtuales en Apache

Autor: Iván Gutiérrez Mateos

Un único Apache (el de XAMPP, 2.4.58, en Windows) sirve dos sitios distintos según el nombre de dominio: `sucursal1.local` y `sucursal2.local`.

| Archivo | Qué es |
| --- | --- |
| `Practica U2 - Hosts virtuales - Gutierrez Mateos Ivan.pdf` | Entrega: los pasos y las 4 capturas obligatorias |
| `informe.html` | Fuente del PDF |
| `capturas/` | 1 hosts · 2a httpd-vhosts.conf · 2b `httpd.exe -t` · 3 y 4 navegador |
| `web/sucursal1`, `web/sucursal2` | Copia de los `index.html` publicados en `C:\xampp\htdocs` |
| `web/httpd-vhosts-practica.conf` | Bloques añadidos al final de `C:\xampp\apache\conf\extra\httpd-vhosts.conf` |

## Cambios hechos en el equipo

- **`C:\xampp\htdocs\sucursal1` y `\sucursal2`:** las dos webs.
- **`httpd-vhosts.conf`:** un VirtualHost para `localhost` (para que siga siendo el sitio por defecto) y los de las dos sucursales. La copia del original está en `httpd-vhosts.conf.bak-20261208`.
- **`C:\Windows\System32\drivers\etc\hosts`:** las dos líneas que apuntan a `127.0.0.1`.
