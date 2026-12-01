## Why

Para el certificado de aptitud legal el estudiante necesita el certificado de requisitos habilitantes y el récord académico. El récord que se obtiene del sistema no sirve mientras está en proceso de titulación, así que debe pedirlo por correo al Coordinador de Carrera. La aplicación solo lo menciona en una nota y su única solicitud pide los requisitos habilitantes, sin el récord.

## What Changes

- Nuevo oficio editable "Solicitud de requisitos habilitantes y récord académico", dirigido al Coordinador de Carrera: un solo oficio pide los dos documentos e indica que el récord del sistema no sirve por estar en proceso de titulación.
- En el certificado de aptitud legal, las tarjetas "Récord académico" y "Requisitos habilitantes" ofrecen "Solicitar" con ese mismo oficio y su correo a informacion.fisei@uta.edu.ec. El PDF se descarga unido a la cédula guardada en Documentos.
- La propuesta y el cambio de modalidad conservan la solicitud que pide solo los requisitos habilitantes.

## Capabilities

### Modified Capabilities

- `graduation-workflow`: solicitud por correo del récord académico junto con los requisitos habilitantes en aptitud legal.

## Impact

- `src/catalog/workflows.ts`, `src/catalog/templates.ts`, `src/catalog/sources.ts`, `src/catalog/authorities.ts`, `src/catalog/templates/source-content.json`, `public/sources/EST-03.txt`, `src/export/template-registry.ts`.
- Tests unitarios del catálogo y de los anexos, de integración y e2e del correo de solicitud.
