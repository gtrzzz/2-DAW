IES KURSAAL · 2º CFGS DAW · DESPLIEGUE DE APLICACIONES WEB (0614) 

# Actividad Práctica (Unidad 2): Configuración de Hosts Virtuales en Apache 

Unidad 2: Configuración y administración de servidores Web · Modalidad: Práctica guiada (Linux o Windows) 

Objetivo de la práctica: Configurar un único servidor web Apache para alojar y servir dos sitios web independientes ( sucursal1.local y sucursal2.local ) utilizando VirtualHosts basados en nombre, de modo que cada dirección muestre una página diferente en el navegador. 

## Paso 1. Crear las carpetas y páginas web 

Crea dos carpetas independientes dentro del directorio raíz de publicación de tu servidor Apache y guarda un archivo index.html dentro de cada una: 

- En Linux (Ubuntu / Debian): /var/www/sucursal1/index.html y /var/www/sucursal2/index.html 

- En Windows (Apache Lounge): C:\Apache24\htdocs\sucursal1\index.html y C:\Apache24\htdocs\sucursal2\index.html 

Cada archivo index.html debe mostrar un título distinto (por ejemplo, «Bienvenido a la Sucursal 1» y «Bienvenido a la Sucursal 2») e incluir de forma visible tu nombre y apellidos. 

## Paso 2. Configurar la resolución local (archivo hosts) 

Como los dominios sucursal1.local y sucursal2.local son privados y no existen en Internet, debes añadirlos al archivo hosts de tu equipo para que apunten a tu servidor local ( 127.0.0.1 ): 

- En Linux: edita /etc/hosts con permisos de administrador ejecutando sudo nano /etc/hosts . 

- En Windows: abre el Bloc de Notas como Administrador y abre el archivo C:\Windows\System32\drivers\etc\hosts . 

Añade las siguientes dos líneas al final del archivo y guarda los cambios: 

127.0.0.1 sucursal1.local www.sucursal1.local 127.0.0.1 sucursal2.local www.sucursal2.local 

## Paso 3. Configurar los VirtualHosts en Apache 

Sigue únicamente la opción correspondiente al sistema operativo donde tengas instalado Apache. 

IES Kursaal · Despliegue de Aplicaciones Web (0614) · Práctica Unidad 2 

Página 1 de 3 

### Opción A: Linux (Ubuntu / Debian) 

1. Crea dos archivos de configuración dentro de /etc/apache2/sites-available/ llamados sucursal1.conf y sucursal2.conf . 

2. Introduce el siguiente contenido en sucursal1.conf (y haz el equivalente para sucursal2.conf cambiando el número de sucursal): 

<VirtualHost *:80> DocumentRoot /var/www/sucursal1 ServerName www.sucursal1.local ServerAlias sucursal1.local </VirtualHost> 

3. Habilita ambos sitios virtuales con el comando a2ensite y recarga Apache para aplicar los cambios: 

sudo a2ensite sucursal1.conf sudo a2ensite sucursal2.conf sudo systemctl reload apache2 

### Opción B: Windows (Apache Lounge) 

1. Abre el archivo C:\Apache24\conf\httpd.conf , busca la línea #Include conf/extra/httpdvhosts.conf y elimina el carácter # del principio para habilitarla. Guarda el archivo. 

2. Abre C:\Apache24\conf\extra\httpd-vhosts.conf y añade al final los dos bloques siguientes: 

<VirtualHost *:80> DocumentRoot "C:/Apache24/htdocs/sucursal1" ServerName www.sucursal1.local ServerAlias sucursal1.local </VirtualHost> <VirtualHost *:80> DocumentRoot "C:/Apache24/htdocs/sucursal2" ServerName www.sucursal2.local ServerAlias sucursal2.local </VirtualHost> 

Nota: Si en la Actividad 1 configuraste Apache en otro puerto (por ejemplo, 8080 u 8081), sustituye 80 por tu puerto en ambos bloques y añádelo al acceder desde el navegador. 

3. Abre la consola (CMD) como administrador, sitúate en C:\Apache24\bin y ejecuta httpd.exe 

   - -t para verificar que devuelve Syntax OK . Después, reinicia el servicio Apache2.4 desde services.msc . 

IES Kursaal · Despliegue de Aplicaciones Web (0614) · Práctica Unidad 2 

Página 2 de 3 

Paso 4. Entrega y evidencias obligatorias 

Entrega en Moodle un único documento en formato PDF con una breve explicación de los pasos realizados y las cuatro capturas obligatorias detalladas en la siguiente tabla: 

|N.º|Evidencia requerida|Qué debe apreciarse claramente en la captura|
|---|---|---|
|1|Archivo<br>hostsmodificado|Las dos líneas añadidas apuntando a<br>127.0.0.1con los<br>dominios<br>sucursal1.localy<br>sucursal2.local .|
|2|Configuración de VirtualHosts|Los dos bloques<br><VirtualHost>completos con sus<br>directivas<br>DocumentRoot,<br>ServerNamey<br>ServerAlias(y ejecución de<br>a2ensiteen Linux o<br>httpd.exe -ten Windows).|
|3|Navegador en<br>sucursal1.local|Barra de direcciones mostrando<br>http://sucursal1.local(nunca<br>file:// ) y el<br>contenido de la Sucursal 1 con tu nombre y apellidos.|
|4|Navegador en<br>sucursal2.local|Barra de direcciones mostrando<br>http://sucursal2.local(nunca<br>file:// ) y el<br>contenido de la Sucursal 2 con tu nombre y apellidos.|



## Criterios de evaluación (sobre 10 puntos) 

|Criterio|Peso|Indicador de logro|
|---|---|---|
|1. Resolución local (hosts)|2,0 ptos|Archivo<br>hostsconfigurado correctamente con<br>ambos dominios apuntando a la IP local.|
|2. Configuración VirtualHosts|2,5 ptos|Dos bloques<br><VirtualHost>bien definidos y<br>habilitados sin errores de sintaxis.|
|3. Comprobación en navegador|4,0 ptos|Ambos dominios responden por HTTP sirviendo<br>contenido distinto y personalizado (2,0 ptos cada<br>uno).|
|4. Calidad documental|1,5 ptos|Entrega en PDF, ordenada, con explicaciones claras y<br>capturas completas y legibles.|



IES Kursaal · Despliegue de Aplicaciones Web (0614) · Práctica Unidad 2 

Página 3 de 3 

