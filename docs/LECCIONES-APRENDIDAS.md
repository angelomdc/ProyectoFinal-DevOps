# Desafios y lecciones aprendidas

## Desafios

### Restricciones de PowerShell

La politica de ejecucion de Windows bloqueo npm.ps1.

Solucion: utilizar npm.cmd sin modificar las politicas
de seguridad del sistema operativo.

### Compatibilidad con SQLite

La plantilla utilizaba Node.js 20.

Solucion: actualizar el entorno local, Docker y el
pipeline a Node.js 24 para utilizar node:sqlite.

### Persistencia de informacion

La plantilla almacenaba tareas en memoria.

Solucion: implementar SQLite y volumenes Docker.

### Monitoreo

La plantilla solamente proporcionaba metricas JSON.

Solucion: integrar Prometheus, Alertmanager y Dozzle.

### Automatizacion

Se incorporaron etapas de analisis estatico, cobertura,
verificacion del contenedor y publicacion en GHCR.

## Lecciones aprendidas

- Importancia de automatizar las pruebas.
- Ventajas de los contenedores reproducibles.
- Utilidad de la integracion y entrega continua.
- Importancia del monitoreo y las alertas.
- Necesidad de proteger las credenciales.
- Beneficios de documentar los procedimientos.
- Diferencias entre alojamiento estatico y backend.

## Validacion final

Los resultados de las pruebas y las evidencias del
pipeline se incorporaran despues de su ejecucion.
