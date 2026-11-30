## 1. Dominio y catálogo

- [x] 1.1 Dividir el requisito en dos tarjetas con las categorías `notas` y `notas-2` y retirar `requiredFiles` y `fileOwner`. Probar en `tests/unit/catalog.test.ts` y `tests/unit/workflow.test.ts`.
- [x] 1.2 Migrar el segundo oficio a `notas-2` en la base local y al restaurar respaldos. Probar en `tests/unit/consolidate-files.test.ts`.

## 2. Interfaz

- [x] 2.1 Mostrar una tarjeta por oficio. Probar en `tests/integration/workflow-evidence.test.tsx`.
- [x] 2.2 Revisar con `playwright-cli` en escritorio y móvil.

## 3. Verificación

- [x] 3.1 Pasar `pnpm typecheck`, `pnpm lint` y `pnpm test`.
