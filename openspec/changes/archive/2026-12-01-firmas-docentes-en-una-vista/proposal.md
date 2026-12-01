## Why

Reunir las firmas pedía marcar casillas en "Preparar" y subir el trabajo firmado en "Resultado"; el modal del mapa solo mostraba las firmas, sin poder marcarlas ni subir el archivo. Además, la firma del Decano se pide directamente a Decanato y el Decano es siempre la misma persona.

## What Changes

- El trámite de firmas se resuelve en una sola vista: lista ordenada y marcable de las cuatro firmas, con "Marcar todas", junto a la carga del trabajo con todas las firmas.
- El modal del mapa muestra esa misma lista y la tarjeta de carga, y permite completar el trámite.
- El correo al Decano va a decanato.fisei@uta.edu.ec con el texto indicado por el estudiante.
- Los oficios al Decano (firma del trabajo y Anexo 15) se dirigen siempre a "Ing. Franklin Oswaldo Mayorga Mayorga, Mg.".

## Capabilities

### Modified Capabilities

- `graduation-workflow`: vista única de firmas, correo a Decanato y nombre fijo del Decano.

## Impact

- `src/catalog/authorities.ts`, `src/catalog/workflows.ts`, `src/domain/annex.ts`, `src/domain/task-steps.ts`, `src/domain/process-map.ts`, `src/domain/workflow.ts`.
- `src/features/workflow/SignatureChecklist.tsx`, `ResultStep.tsx`, `TaskDetail.tsx`, `ProcessMap.tsx`, `RequestButton.tsx`, `src/styles/task-steps.css`.
- Revierte el destinatario de `2026-11-30-oficio-decano-por-informacion`.
