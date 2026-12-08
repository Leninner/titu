## 1. Catálogo

- [x] 1.1 Agregar a `dia-hora` los documentos de aptitud legal por modalidad y el informe final del tutor, con nombre estándar. Probar lista y orden en `tests/unit/catalog.test.ts`.

## 2. Dominio

- [x] 2.1 Eliminar `dayHourGaps` y su prueba en `tests/unit/workflow.test.ts`.

- [x] 2.2 Armar el ZIP solo con los requisitos de la modalidad y empresa del estudiante, para que un archivo no se repita por cada modalidad. Probar en `tests/unit/submission-entries.test.ts`.

## 3. Interfaz

- [x] 3.1 Probar en `tests/integration/workflow-evidence.test.tsx` que la solicitud muestra las tarjetas nuevas y reutiliza los archivos de Documentos.
- [x] 3.2 Quitar de `tests/e2e/workflow-journeys.spec.ts` la reutilización manual de versiones de aptitud legal.
- [x] 3.3 Revisar la pantalla en escritorio y móvil con un script de Playwright (`playwright-cli` no está instalado).

## 4. Verificación

- [x] 4.1 Pasar `pnpm typecheck`, `pnpm lint` y `pnpm test`.
