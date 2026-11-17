# Tienda Moda API

API REST de e-commerce de moda y calzado. Proyecto del parcial de Pruebas de Software.

**Stack:** Node.js, Express, MongoDB Atlas (Mongoose), JWT, Bcrypt, Jest + Supertest, GitHub Actions, Newman/Postman, JMeter.

## Enlaces del proyecto

| Recurso | Enlace |
|---|---|
| Repositorio | https://github.com/kiwinburbano2020-droid/tienda-moda-api- |
| Gestión (Jira) | https://kiwin-damian-burbano-cabezas.atlassian.net/jira/software/projects/MODA/boards/2/backlog |
| Colección pública de Postman | [Ver Documentación en Postman](https://kiwinburbano2020-2690433.postman.co/workspace/KIWIN-DAMIAN-BURBANO-CABEZAS's-~1de5a986-3e19-49ba-8d05-cbb9f73155dc/documentation/59291140-3d98d5a1-0f5a-43bc-b18a-e2e7a3956756) |
| Plantilla SCRUM | `docs/SCRUM_tienda_moda.xlsx` (exportar la hoja de cálculo y subirla aquí) |
| Rutas y endpoints | [docs/routes.md](docs/routes.md) |

## Instalación

```bash
npm install
```

Crea los archivos de entorno a partir de `.env.example` (no se suben al repositorio):

- `.env.development` → base `moda_dev`
- `.env.test` → base **distinta** (por ejemplo `moda_test`) para las pruebas de integración

Variables: `PORT`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`.

## Uso

```bash
npm run seed:admin   # crea admin@tiendamoda.com (rol admin)
npm start            # servidor en el puerto de .env.development
npm test             # pruebas unitarias + integración (Jest)
```

## Estructura

```
.github/workflows/test.yml   Pipeline CI: Jest + Newman
docs/routes.md               Documentación de rutas
jmeter/                      Plan de carga (.jmx) y reporte HTML
postman/                     Colección y entornos (local y CI)
scripts/seedAdmin.js         Crea el usuario administrador
src/                         Código fuente (controllers, models, routes, middlewares)
tests/unit                   15 pruebas unitarias
tests/integration            17 pruebas de integración
```

## Pruebas

- **Unitarias (15):** validaciones de modelos User y Product, comparación de contraseñas con Bcrypt, middlewares `protect` y `restrictTo`, firma y verificación de JWT.
- **Integración (17):** registro, login, control de acceso (401/403), CRUD de productos, órdenes con descuento de stock.

```bash
npm run test:unit
npm run test:integration
```

## Pipeline (GitHub Actions)

En cada push a `main` se levanta un MongoDB de servicio y se ejecutan: `npm test` (Jest), el seed del admin, la API y **Newman** con la colección de `postman/`.

Ejecución local de Newman (con la API corriendo):

```bash
npx newman run postman/tienda-moda.postman_collection.json -e postman/tienda-moda.postman_environment.json
```

## Pruebas de carga y seguridad (JMeter)

El plan `jmeter/tienda-moda.jmx` hace login, extrae el token JWT y prueba 5 rutas privadas
(POST/PUT/DELETE de productos y POST/GET de órdenes) más una prueba de seguridad con token inválido (401).

```bash
# con la API corriendo en el puerto 3000
jmeter -n -t jmeter/tienda-moda.jmx -l jmeter/resultados.jtl -e -o jmeter/reporte -JPORT=3000
```

Abrir `jmeter/reporte/index.html`. Parámetros opcionales: `-JUSERS=20 -JRAMP=10 -JLOOPS=3`.
(Antes de repetir la ejecución, borrar `jmeter/reporte` y `jmeter/resultados.jtl`.)
