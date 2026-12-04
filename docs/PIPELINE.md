# Documentacion del pipeline CI/CD

## Archivo de configuracion

.github/workflows/ci.yml

## Eventos

- Push a main.
- Pull requests hacia main.
- Ejecucion manual.

## Integracion continua

El pipeline obtiene el codigo, instala dependencias
mediante npm ci y ejecuta ESLint y Jest.

Las pruebas verifican los endpoints, validaciones,
operaciones CRUD, metricas y persistencia SQLite.

El reporte de cobertura se almacena como artefacto.

## Construccion

Docker genera una imagen con Node.js 24 Alpine.
La aplicacion utiliza un usuario sin privilegios root.

Se ejecuta un contenedor temporal y se verifica /health.

## Entrega continua

Cuando las pruebas son exitosas, los cambios en main
generan una imagen publicada en GitHub Container Registry.

Se utilizan dos etiquetas:

- latest
- SHA del commit

La autenticacion utiliza GITHUB_TOKEN.

## Despliegue

GitHub Actions publica el frontend estatico en GitHub Pages.
El backend requiere un entorno compatible con contenedores.

## Control de calidad

Si ESLint, las pruebas o la verificacion Docker fallan,
la publicacion y el despliegue quedan bloqueados.

## Seguridad

- Permisos limitados por trabajo.
- Credenciales mediante secretos de GitHub.
- Exclusiones mediante .gitignore y .dockerignore.
- Dependencias reproducibles con package-lock.json.
