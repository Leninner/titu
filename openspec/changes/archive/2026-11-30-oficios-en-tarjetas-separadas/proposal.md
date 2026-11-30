## Why

Los dos oficios de calificación se suben en una sola tarjeta que cuenta "1 de 2". No queda claro cuál oficio falta ni de qué calificador es cada archivo.

## What Changes

- "Oficios de calificación" se divide en dos tarjetas: "Oficio del primer calificador" y "Oficio del segundo calificador", cada una con un solo archivo.
- Aplica en el resultado de la designación de calificadores (Proyecto y Artículo), en el resultado de la recalificación y en el certificado de aptitud legal.
- Los expedientes y respaldos con dos oficios en la tarjeta anterior se migran: el más antiguo queda como primero y el siguiente como segundo.
- Se retira el conteo de archivos por requisito (`requiredFiles`, `fileOwner`), que solo usaba esta tarjeta.

## Capabilities

### Modified Capabilities

- `graduation-workflow`: un oficio de calificación por tarjeta.

## Impact

- `src/catalog/workflows.ts`, `src/domain/types.ts`, `src/domain/workflow.ts`, `src/domain/file-names.ts`, `src/features/workflow/RequirementsPanel.tsx`, `src/features/documents/document-categories.ts`.
- `src/storage/consolidate-files.ts`, `src/storage/db.ts`, `src/storage/repository.ts`, tests.
