## Why

Cada calificador consigna su nota en un oficio o memorando propio de Quipux, así que el estudiante recibe dos documentos. La aplicación trata las calificaciones como un solo documento ("Anexo 12 · Calificaciones") y da el requisito por cumplido con un archivo.

## What Changes

- El documento de calificaciones pasa a llamarse "Oficios de calificación" e indica que hay uno por calificador.
- El requisito exige dos archivos en el resultado de la designación de calificadores (Proyecto y Artículo), en el resultado de la recalificación y en el certificado de aptitud legal. Con uno solo, la tarjeta muestra "1 de 2" y el trámite lista "Falta 1 de 2: Oficios de calificación".
- Los textos de la guía y de las notas dejan de presentar el Anexo 12 como un documento único.

## Capabilities

### Modified Capabilities

- `graduation-workflow`: nuevo requisito de un oficio por calificador.

## Impact

- `src/domain/types.ts`, `src/domain/workflow.ts`, `src/catalog/workflows.ts`, `src/domain/file-names.ts`, `src/features/documents/document-categories.ts`, `src/features/workflow/RequirementsPanel.tsx`, tests.
