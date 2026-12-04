# Manual de operaciones

## Iniciar infraestructura

    docker compose up -d --build

## Verificar estado

    docker compose ps

## Consultar logs

    docker compose logs -f app

Tambien se pueden visualizar desde Dozzle:
http://localhost:8080

## Monitoreo

Prometheus consulta las metricas cada 5 segundos.

Metricas disponibles:

- http_requests_total
- http_errors_total
- up

Prometheus: http://localhost:9090

## Alertas

ApplicationDown:
Se activa cuando la aplicacion deja de responder.

ApplicationErrors:
Se activa cuando se detectan errores internos HTTP.

Alertmanager: http://localhost:9093

Las alertas se visualizan localmente.

## Simular una interrupcion

    docker compose stop app

Consultar las alertas en Prometheus y Alertmanager.

Restablecer el servicio:

    docker compose start app

## Reiniciar la aplicacion

    docker compose restart app

## Actualizar la infraestructura

    git pull
    docker compose up -d --build

## Respaldo de SQLite

Detener temporalmente la aplicacion:

    docker compose stop app

Copiar la base de datos:

    docker cp devops-app:/app/data/tareas.db ./backup-tareas.db

Reiniciar el servicio:

    docker compose start app

## Detener infraestructura

    docker compose down

No utilizar la opcion -v si se desea conservar los datos.

## Consideraciones de seguridad

Los servicios de monitoreo estan limitados a localhost.
Dozzle utiliza el socket de Docker y debe mantenerse
en un entorno controlado.
