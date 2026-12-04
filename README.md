# DevOps Task Manager

## Proyecto Final - Electiva 1 - ITLA

Aplicacion web de gestion de tareas que integra desarrollo,
automatizacion, pruebas, contenedores y monitoreo mediante
un pipeline DevOps.

## Objetivo

Disenar e implementar un pipeline CI/CD completo utilizando
herramientas gratuitas y buenas practicas de desarrollo.

## Tecnologias

- HTML, CSS y JavaScript
- Node.js 24 y Express
- SQLite
- Git y GitHub
- GitHub Actions
- Docker y Docker Compose
- GitHub Container Registry
- Jest y Supertest
- ESLint
- Prometheus
- Alertmanager
- Dozzle

## Funcionalidades

- Crear, consultar, completar y eliminar tareas.
- Persistencia de datos mediante SQLite.
- Pruebas automatizadas.
- Analisis estatico de codigo.
- Publicacion automatica de imagenes Docker.
- Monitoreo de disponibilidad y errores.
- Visualizacion centralizada de logs.
- Alertas automaticas.

## Instalacion rapida

    npm ci
    npm start

Aplicacion: http://localhost:3000

## Ejecutar infraestructura completa

    docker compose up -d --build

## Servicios

| Servicio | URL |
|---|---|
| Aplicacion | http://localhost:3000 |
| Healthcheck | http://localhost:3000/health |
| Metricas JSON | http://localhost:3000/metrics |
| Metricas Prometheus | http://localhost:3000/prometheus |
| Prometheus | http://localhost:9090 |
| Alertmanager | http://localhost:9093 |
| Logs centralizados | http://localhost:8080 |

## Pruebas

    npm run lint
    npm test

Cobertura minima: 80% en lineas, funciones y sentencias,
y 70% en ramas.

## Pipeline CI/CD

1. Obtener codigo fuente.
2. Instalar dependencias.
3. Ejecutar ESLint.
4. Ejecutar pruebas y generar cobertura.
5. Construir imagen Docker.
6. Verificar funcionamiento del contenedor.
7. Publicar imagen en GHCR.
8. Desplegar frontend estatico en GitHub Pages.

GitHub Pages solo aloja archivos estaticos.
La aplicacion completa se ejecuta mediante Docker.

## Documentacion

- [Guia de instalacion](docs/INSTALACION.md)
- [Documentacion del pipeline](docs/PIPELINE.md)
- [Manual de operaciones](docs/OPERACIONES.md)
- [Lecciones aprendidas](docs/LECCIONES-APRENDIDAS.md)

## Licencia

MIT

## Resultados de las pruebas

| Indicador | Resultado |
|---|---|
| Pruebas automatizadas | 17 de 17 aprobadas |
| Suites de pruebas | 2 de 2 aprobadas |
| Cobertura de sentencias | 92% |
| Cobertura de ramas | 71.87% |
| Cobertura de funciones | 100% |
| Cobertura de lineas | 93.15% |
| ESLint | Sin errores |
| Codigo de salida | 0 |

Todos los umbrales globales de cobertura fueron alcanzados.
