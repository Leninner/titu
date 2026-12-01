## Context

`submissionEmail` define destinatario, asunto y propósito del correo de un trámite. Los adjuntos se listan con el nombre original del archivo, numerados.

## Decisions

- **`fileName` opcional en `submissionEmail`.** Es una plantilla con los mismos marcadores del asunto. Cuando existe, el correo la muestra en una fila "Archivo" con botón de copiar y la usa, con la extensión del archivo, en la lista de adjuntos sin numerar. Los demás trámites no cambian.
- **Marcador `apellidosNombres`.** El perfil guarda el nombre completo en orden nombres y apellidos. Con tres o más palabras, las dos últimas son los apellidos y pasan al inicio; con menos, se invierte el orden.
- **La aplicación no renombra el archivo.** El estudiante adjunta su propio PDF; la aplicación le da el nombre para copiarlo.

## Risks

- Un apellido compuesto ("De la Cruz") queda mal ordenado. El estudiante puede corregir el nombre al renombrar el archivo.
