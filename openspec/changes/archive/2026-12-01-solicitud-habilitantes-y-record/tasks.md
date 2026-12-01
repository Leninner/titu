## 1. Catálogo y plantilla

- [x] 1.1 Agregar la fuente `EST-03` y la plantilla `solicitud-habilitantes-record` con su texto, destinatario y firma. Probar en `tests/unit/catalog.test.ts` y `tests/unit/annex-fields.test.ts`.
- [x] 1.2 Dar a las tarjetas "Récord académico" y "Requisitos habilitantes" de aptitud legal la plantilla, el correo y la cédula como anexo del PDF. Probar en `tests/unit/catalog.test.ts`.

## 2. Interfaz

- [x] 2.1 Cubrir el correo y el PDF unido a la cédula en `tests/e2e/request-email.spec.ts` y mover las pruebas de la solicitud solo de habilitantes a la propuesta.
- [x] 2.2 Revisar con `playwright-cli` en escritorio y móvil.

## 3. Verificación

- [x] 3.1 Pasar `pnpm typecheck`, `pnpm lint` y `pnpm test`.
