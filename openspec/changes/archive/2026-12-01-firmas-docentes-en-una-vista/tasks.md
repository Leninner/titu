## 1. Catálogo y dominio

- [x] 1.1 Fijar el nombre y el correo del Decano y usarlos en el requisito, la guía y el correo. Probar en `tests/unit/catalog.test.ts`.
- [x] 1.2 Reponer el destinatario en los oficios al Decano. Probar en `tests/unit/annex.test.ts`.
- [x] 1.3 Dejar el trámite de firmas en un solo paso y contar las firmas en el mapa. Probar en `tests/unit/task-steps.test.ts`.

## 2. Interfaz

- [x] 2.1 Crear la lista de firmas marcable con "Marcar todas" y mostrarla junto a la carga en el trámite. Probar en `tests/integration/workflow-evidence.test.tsx`.
- [x] 2.2 Mostrar la lista, la carga y "Completar trámite" en el modal del mapa.

## 3. Verificación

- [x] 3.1 Pasar `pnpm typecheck`, `pnpm lint` y `pnpm test`.
- [x] 3.2 Revisar la interfaz en escritorio y móvil con capturas de Playwright.
