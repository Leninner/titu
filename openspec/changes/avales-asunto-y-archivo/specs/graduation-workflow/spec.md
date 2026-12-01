## MODIFIED Requirements

### Requirement: Aval inicial de Biblioteca por correo

El sistema SHALL pedir en "Biblioteca: aval inicial" el trabajo con las páginas 3 y 4 (derechos de autor y autoría) firmadas por el estudiante, SHALL preparar el correo a md.paredes@uta.edu.ec con el asunto "AVAL INICIAL", SHALL indicar que el archivo se nombra con apellidos, nombres y número de cédula del estudiante y SHALL registrar como resultado el trabajo que Biblioteca devuelve firmado, avisando que esa firma no se ve en el documento. Fuente: `BIB-02`.

#### Scenario: Correo del aval inicial

- **WHEN** abre la pestaña "Enviar" de "Biblioteca: aval inicial"
- **THEN** ve el destinatario md.paredes@uta.edu.ec con su botón de copiar, el asunto "AVAL INICIAL" y la indicación de adjuntar el PDF sin comprimir.

#### Scenario: Nombre del archivo del aval inicial

- **WHEN** abre la pestaña "Enviar" de "Biblioteca: aval inicial" con el nombre "Lenin Giovanni Mazabanda Pullutaxi" y la cédula "1800000001" en el perfil
- **THEN** ve la fila "Archivo" con "Mazabanda Pullutaxi Lenin Giovanni 1800000001" y su botón de copiar.

#### Scenario: Resultado del aval inicial

- **WHEN** abre la pestaña "Resultado" de "Biblioteca: aval inicial"
- **THEN** ve la tarjeta "Trabajo con aval inicial" para subir el documento que devolvió Biblioteca.

### Requirement: Aval final de Biblioteca por correo

El sistema SHALL pedir en "Biblioteca: aval final" el trabajo con todas las firmas, SHALL preparar el correo a md.paredes@uta.edu.ec con el asunto "AVAL FINAL", SHALL indicar que el archivo se nombra con apellidos, nombres y número de cédula del estudiante y SHALL registrar como resultado el aval final de Biblioteca, que deja el trabajo listo para el repositorio de la UTA. Fuente: `BIB-02`.

#### Scenario: Correo del aval final

- **WHEN** abre la pestaña "Enviar" de "Biblioteca: aval final" con el nombre "Ana Pérez" y la cédula "1800000001" en el perfil
- **THEN** ve el destinatario md.paredes@uta.edu.ec, el asunto "AVAL FINAL" y la fila "Archivo" con "Pérez Ana 1800000001".

#### Scenario: Trabajo ya subido en las firmas

- **WHEN** registró el trabajo con todas las firmas como resultado del trámite de firmas
- **THEN** "Biblioteca: aval final" lo muestra ya incluido en Preparar.
