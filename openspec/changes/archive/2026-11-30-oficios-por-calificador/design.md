## Context

`gradeReports` (categoría `notas`) es un requisito de archivo que ya admite varios archivos, pero `fileGap` y la tarjeta lo dan por cumplido con uno. Los oficios aportados (UTA-DOC-FISEI-2026-0084-O y UTA-DOC-FISEI-2026-3147-M) muestran un documento por calificador.

## Decisions

- **Un requisito con dos archivos, no dos requisitos.** Se agrega `requiredFiles` a `Requirement` y `gradeReports` lo fija en 2. Mantiene la categoría `notas`, así que los archivos ya subidos siguen valiendo y no hay migración. Dos categorías separadas obligarían a migrar y a decidir a qué calificador pertenece cada archivo existente.
- **Regla genérica.** `fileGap` y la tarjeta comparan los archivos seleccionados con `requiredFiles` (1 por defecto), sin conocer la categoría.
- **Las notas siguen escribiéndose a mano**; no se leen del PDF.

## Risks

- Un trámite ya completado con un solo archivo de calificaciones conserva su estado; el faltante aparece solo donde el requisito aún se evalúa (por ejemplo, aptitud legal sin enviar).
