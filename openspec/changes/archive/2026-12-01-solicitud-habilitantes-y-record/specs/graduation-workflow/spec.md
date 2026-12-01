## ADDED Requirements

### Requirement: Solicitud de requisitos habilitantes y récord académico

El sistema SHALL ofrecer en las tarjetas "Récord académico" y "Requisitos habilitantes" del certificado de aptitud legal un mismo oficio editable al Coordinador de Carrera que pide ambos documentos, con su correo a informacion.fisei@uta.edu.ec, y SHALL unir la cédula guardada al PDF del oficio. Fuentes: `UT-21`, `EST-03` (modelo de la aplicación). Modalidades: todas. Responsable: Estudiante.

#### Scenario: Correo y oficio desde el récord académico

- **WHEN** el estudiante "Lenin Giovanni Mazabanda Pullutaxi" pulsa "Solicitar" en la tarjeta "Récord académico" del certificado de aptitud legal
- **THEN** ve el correo a informacion.fisei@uta.edu.ec con el asunto "Solicitud de requisitos habilitantes y récord académico – Lenin Mazabanda" y el oficio dirigido al Coordinador de la Carrera, que pide el certificado de requisitos habilitantes y el récord académico e indica que el récord del sistema no sirve por estar en proceso de titulación.

#### Scenario: Un solo oficio para ambos documentos

- **WHEN** pulsa "Solicitar" en la tarjeta "Requisitos habilitantes" del certificado de aptitud legal
- **THEN** ve el mismo oficio y el mismo correo que en "Récord académico", con lo que ya llenó.

#### Scenario: PDF con la cédula unida

- **WHEN** tiene la cédula en Documentos y descarga "PDF + cédula"
- **THEN** el PDF contiene el oficio seguido de las páginas de la cédula.

#### Scenario: Cédula sin subir

- **WHEN** no tiene la cédula en Documentos
- **THEN** aparece "Falta cédula" enlazado a Documentos y el PDF se descarga solo con el oficio.

#### Scenario: Habilitantes fuera de aptitud legal

- **WHEN** pulsa "Solicitar" en la tarjeta "Requisitos habilitantes" de la propuesta
- **THEN** ve la solicitud que pide solo el certificado de requisitos habilitantes.
