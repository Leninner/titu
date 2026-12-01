## Why

Biblioteca pide que los correos de aval lleguen con un asunto fijo ("AVAL INICIAL" o "AVAL FINAL") y con el archivo nombrado con apellidos, nombres y número de cédula. La aplicación prepara otro asunto y no dice cómo nombrar el archivo.

## What Changes

- El asunto del correo de "Biblioteca: aval inicial" pasa a ser "AVAL INICIAL" y el de "Biblioteca: aval final", "AVAL FINAL", sin el nombre del estudiante.
- El correo preparado muestra el nombre que debe llevar el archivo: apellidos, nombres y número de cédula, con botón de copiar, y lo usa en la lista de adjuntos.

## Capabilities

### Modified Capabilities

- `graduation-workflow`: asunto y nombre de archivo de los correos de aval de Biblioteca.

## Impact

- `src/catalog/workflows.ts`, `src/domain/types.ts`, `src/domain/submission-email.ts`, `src/domain/student-name.ts`, `src/features/workflow/EmailComposer.tsx`, `public/sources/BIB-02.txt`, tests.
