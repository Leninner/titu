## Why

El proceso real de Biblioteca tiene cuatro pasos y dos de ellos se hacen por correo con Biblioteca (md.paredes@uta.edu.ec): el aval inicial y el aval final. La aplicación trata la firma del estudiante como una visita presencial sin documento de vuelta, separa las firmas docentes de la del Decano y une el aval final a la firma de Decanato, sin correo ni asunto propios.

## What Changes

- **Revisión inicial**: sigue presencial; deja de presentarse como el aval inicial y guarda las observaciones de la revisión.
- **Aval inicial** (antes "firma del estudiante"): el estudiante envía a md.paredes@uta.edu.ec el trabajo con las páginas 3 y 4 (derechos de autor y autoría) firmadas y registra el trabajo que Biblioteca devuelve firmado, aunque su firma no se vea. Sigue bloqueado hasta tener las notas de los calificadores.
- **Firmas** (antes "firmas del tutor y de los calificadores"): un solo trámite con las firmas en orden de tutor, calificadores y Decano, sin paso Enviar, con un oficio al Decano que se descarga unido a la cédula.
- **Aval final** (antes "firma de Decanato y aval final"): el estudiante envía el trabajo con todas las firmas al mismo correo con el asunto "Aval Final - Trabajo de Titulación {nombre}" y registra el aval final.
- El borrador de correo muestra el destinatario y el asunto propios del trámite y pide adjuntar el PDF sin comprimir.

## Capabilities

### Modified Capabilities

- `graduation-workflow`: los cuatro trámites de Biblioteca, sus correos y las etapas del trabajo.
- `workspace-interface`: nombre del paso bloqueado en el mapa.

## Impact

- `src/catalog/workflows.ts`, `src/catalog/templates.ts`, `src/catalog/sources.ts`, `src/catalog/templates/source-content.json`, `public/sources/`, `src/export/template-registry.ts`.
- `src/domain/types.ts`, `src/domain/submission-email.ts`, `src/domain/task-steps.ts`, `src/domain/workflow.ts`, `src/domain/thesis-stages.ts`, `src/domain/file-names.ts`.
- `src/features/workflow/EmailComposer.tsx`, `src/features/workflow/GradingBoard.tsx`, `src/features/documents/document-categories.ts`, tests.
