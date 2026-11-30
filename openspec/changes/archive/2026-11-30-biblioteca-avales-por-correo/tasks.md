## 1. Dominio y catálogo

- [x] 1.1 Agregar `submissionEmail` y `collectsSignatures` a `WorkflowDefinition`; usar el destinatario, asunto y propósito en `buildSubmissionEmail` y quitar el paso Enviar en trámites de firmas. Probar en `tests/unit/submission-email.test.ts` y `tests/unit/task-steps.test.ts`.
- [x] 1.2 Reescribir los cuatro trámites de Biblioteca y agregar la etapa `tesis-aval-inicial`. Probar en `tests/unit/catalog.test.ts`.
- [x] 1.3 Agregar las fuentes `BIB-02` y `EST-02` y la plantilla `oficio-firma-decano`. Probar en `tests/unit/catalog.test.ts`.

## 2. Interfaz

- [x] 2.1 Mostrar destinatario y adjunto en PDF en el borrador de correo. Probar en `tests/integration/workflow-evidence.test.tsx`.
- [x] 2.2 Actualizar el enlace del promedio aprobado a "Biblioteca: aval inicial". Probar en `tests/integration/grading-phase.test.tsx`.
- [x] 2.3 Revisar con `playwright-cli` en escritorio y móvil.

## 3. Verificación

- [x] 3.1 Pasar `pnpm typecheck`, `pnpm lint` y `pnpm test`.
