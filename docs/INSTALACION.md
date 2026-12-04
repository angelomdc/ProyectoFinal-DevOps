# Guia de instalacion

## Requisitos

- Node.js 24 o superior
- Git
- Docker Desktop
- Docker Compose
- Cuenta de GitHub

## Instalacion local

    git clone URL_DEL_REPOSITORIO
    cd plantilla-devops-itla
    npm ci
    npm start

En Windows PowerShell se puede utilizar npm.cmd.

Abrir http://localhost:3000.

## Instalacion mediante Docker

Iniciar Docker Desktop y ejecutar:

    docker compose up -d --build

Consultar los contenedores:

    docker compose ps

## Imagen publicada

Sustituir PROPIETARIO y REPOSITORIO por los datos de GitHub.

    docker pull ghcr.io/PROPIETARIO/REPOSITORIO:latest

Si el paquete es privado, se requiere autenticacion.

    docker run -d -p 127.0.0.1:3000:3000 -v tareas-data:/app/data ghcr.io/PROPIETARIO/REPOSITORIO:latest

## Persistencia

SQLite almacena los datos en /app/data/tareas.db.
Docker Compose utiliza un volumen persistente.

## Detener los servicios

    docker compose down

Los datos se conservan mientras no se eliminen los volumenes.
