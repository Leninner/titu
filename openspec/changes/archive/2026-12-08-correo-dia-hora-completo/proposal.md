## Why

El correo de la solicitud de fecha de sustentación listaba solo siete adjuntos, de la cédula al informe final del tutor, porque el correo enumera únicamente los requisitos con nombre estándar. Faltaban la solicitud, el certificado de aptitud legal, el título de bachiller, las resoluciones, la carta de la empresa, el trabajo y el aval final.

## What Changes

- Todos los documentos de la solicitud de fecha de sustentación tienen nombre estándar, salvo el trabajo final, que conserva en el ZIP el nombre con apellidos, nombres y cédula.
- El correo lista todos los documentos obligatorios del trámite cuando el trámite usa nombres estándar; el que no tiene nombre estándar aparece con su etiqueta.

## Capabilities

### Modified Capabilities

- `graduation-workflow`: adjuntos del correo de envío y nombres del ZIP de la solicitud de fecha de sustentación.

## Impact

- `src/catalog/workflows.ts`, `src/domain/submission-email.ts`.
- `tests/unit/submission-email.test.ts`, `tests/unit/submission-entries.test.ts`.
