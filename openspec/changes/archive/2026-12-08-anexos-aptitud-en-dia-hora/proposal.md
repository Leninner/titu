## Why

El Anexo 14 pide adjuntar el certificado de aptitud legal con los mismos documentos presentados para obtenerlo: cédula y papeleta, récord académico, requisitos habilitantes, no adeudar vigente y notas de los calificadores. La solicitud de fecha de sustentación solo los menciona en un subtítulo, no ofrece dónde adjuntarlos y además exige las "versiones exactas" del envío de aptitud legal, que el estudiante no puede seleccionar. Un paquete aceptado del período anterior confirma la lista y el orden.

## What Changes

- La solicitud de fecha de sustentación pide, después del certificado de aptitud legal, cada documento con que se obtuvo: cédula y papeleta, récord académico, requisitos habilitantes, no adeudar y, en Proyecto y Artículo, los oficios de los dos calificadores; en examen complexivo, el informe de asistencia y las resoluciones del examen.
- En Proyecto y Artículo pide también el Anexo 11 (informe final del tutor), después del informe de la empresa.
- Los archivos se toman de las mismas tarjetas de Documentos que usó la aptitud legal y llevan nombre estándar en el ZIP.
- Se elimina la validación de "versiones exactas" del envío de aptitud legal: exigía también el Anexo 15 y el no adeudar ya vencido, que el Anexo 14 no pide.
- El ZIP toma solo los requisitos de la modalidad del estudiante: antes repetía el Anexo 14 tres veces y el trabajo final dos, una por modalidad.

## Capabilities

### Modified Capabilities

- `graduation-workflow`: requisitos de la solicitud de fecha de sustentación o incorporación.

## Impact

- `src/catalog/workflows.ts`, `src/domain/workflow.ts`, `src/domain/submission-entries.ts`.
- `tests/unit/catalog.test.ts`, `tests/unit/workflow.test.ts`, `tests/unit/submission-entries.test.ts`, `tests/unit/final-report-uploads.test.ts`, `tests/integration/workflow-evidence.test.tsx`, `tests/e2e/workflow-journeys.spec.ts`.
