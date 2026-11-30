## MODIFIED Requirements

### Requirement: Revisión presencial de Biblioteca

El sistema SHALL indicar que la revisión del trabajo sin firmas se hace en persona en Biblioteca FISEI con Monica Paredes, únicamente el 10 de noviembre de 2026 de 8:30 a 12:30 y de 14:30 a 16:30, y SHALL NOT pedir que el trabajo se envíe por correo. Como la revisión no entrega un documento, el sistema SHALL NOT pedir un archivo y SHALL ofrecer un campo de texto opcional para anotar las observaciones de la revisión. Fuente: `BIB-01`.

#### Scenario: Guía de la revisión

- **WHEN** abre la tarjeta "Biblioteca: revisión del trabajo sin firmas"
- **THEN** la guía pide acercarse a Biblioteca FISEI el 10 de noviembre en esos horarios, nombra a Monica Paredes, pide tener listos índice, formato, resumen ejecutivo, abstract y palabras clave, avisa que sin pasar la revisión no se emite el aval y no menciona edissonhtoaza@uta.edu.ec.

#### Scenario: Cita en el calendario

- **WHEN** un estudiante de Proyecto o Artículo revisa el calendario
- **THEN** ve la cita "Revisión presencial Biblioteca" el 2026-11-10 a las 08:30, con fuente `BIB-01`.

#### Scenario: Sin paso Enviar

- **WHEN** abre el trámite "Biblioteca: revisión del trabajo sin firmas"
- **THEN** ve solo las pestañas "Preparar" y "Resultado", sin borrador de correo ni botón "Confirmar envío", y Resultado no pide capturas del correo de respuesta.

#### Scenario: Observaciones sin archivo

- **WHEN** abre la pestaña "Resultado" de "Biblioteca: revisión del trabajo sin firmas"
- **THEN** ve el campo de texto "Observaciones de la revisión", no ve un espacio para subir un aval y puede completar el trámite con el trabajo preparado aunque el campo esté vacío.

### Requirement: Regreso a Biblioteca con las notas

El sistema SHALL bloquear "Biblioteca: aval inicial" hasta que la revisión inicial y la designación y calificación estén completadas, y SHALL indicar que el aval inicial se pide con las notas de los calificadores y el trabajo corregido. Fuentes: `UT-22`, `UT-23`, `BIB-02`.

#### Scenario: Sin notas

- **WHEN** la revisión inicial de Biblioteca está completada pero faltan las notas
- **THEN** "Biblioteca: aval inicial" sigue bloqueada y lista "Designación y calificación" como pendiente.

### Requirement: Etapas del trabajo de titulación

El sistema SHALL guardar el trabajo de titulación en tarjetas por etapa (sin firmas, corregido, firmado por el estudiante, con aval inicial y con todas las firmas), y cada trámite SHALL pedir la tarjeta de su etapa.

#### Scenario: Aval inicial

- **WHEN** el estudiante abre "Biblioteca: aval inicial"
- **THEN** el trámite pide "Trabajo firmado por el estudiante" y no acepta el trabajo sin firmas como ese documento.

#### Scenario: Solicitud de fecha de sustentación

- **WHEN** abre la solicitud de fecha de sustentación del Proyecto
- **THEN** el trabajo final firmado se toma de la tarjeta "Trabajo con todas las firmas".

#### Scenario: Documentos

- **WHEN** abre Documentos con archivos en cada etapa
- **THEN** ve una tarjeta por etapa en "Tu trabajo", cada una con su archivo.

## ADDED Requirements

### Requirement: Aval inicial de Biblioteca por correo

El sistema SHALL pedir en "Biblioteca: aval inicial" el trabajo con las páginas 3 y 4 (derechos de autor y autoría) firmadas por el estudiante, SHALL preparar el correo a md.paredes@uta.edu.ec con el asunto "Aval Inicial - Trabajo de Titulación {nombre}" y SHALL registrar como resultado el trabajo que Biblioteca devuelve firmado, avisando que esa firma no se ve en el documento. Fuente: `BIB-02`; el asunto es una decisión de la aplicación.

#### Scenario: Correo del aval inicial

- **WHEN** abre la pestaña "Enviar" de "Biblioteca: aval inicial"
- **THEN** ve el destinatario md.paredes@uta.edu.ec con su botón de copiar, el asunto "Aval Inicial - Trabajo de Titulación" seguido de su nombre y la indicación de adjuntar el PDF sin comprimir.

#### Scenario: Resultado del aval inicial

- **WHEN** abre la pestaña "Resultado" de "Biblioteca: aval inicial"
- **THEN** ve la tarjeta "Trabajo con aval inicial" para subir el documento que devolvió Biblioteca.

### Requirement: Firmas en orden con oficio al Decano

El sistema SHALL reunir en "Biblioteca: firmas del tutor, calificadores y Decano" las firmas del tutor, del primer calificador, del segundo calificador y del Decano, en ese orden, SHALL pedir el trabajo con todas las firmas, SHALL NOT mostrar un paso Enviar y SHALL ofrecer un oficio al Decano que se descarga unido a la cédula, con el correo a decanato.fisei@uta.edu.ec. Fuentes: `BIB-02`, `EST-02`.

#### Scenario: Firmas en orden

- **WHEN** abre "Biblioteca: firmas del tutor, calificadores y Decano"
- **THEN** ve solo "Preparar", con las cuatro firmas listadas en orden, y "Resultado", con la tarjeta "Trabajo con todas las firmas".

#### Scenario: Oficio al Decano

- **WHEN** pulsa "Solicitar" junto a "Firma del Decano"
- **THEN** ve el correo a decanato.fisei@uta.edu.ec y el oficio dirigido al Decano, con el aviso de la cédula si aún no está en Documentos.

#### Scenario: Falta una firma

- **WHEN** marca las firmas del tutor y de los calificadores pero no la del Decano
- **THEN** el trámite lista "Firma del Decano" como pendiente y no se puede completar.

### Requirement: Aval final de Biblioteca por correo

El sistema SHALL pedir en "Biblioteca: aval final" el trabajo con todas las firmas, SHALL preparar el correo a md.paredes@uta.edu.ec con el asunto "Aval Final - Trabajo de Titulación {nombre}" y SHALL registrar como resultado el aval final de Biblioteca, que deja el trabajo listo para el repositorio de la UTA. Fuente: `BIB-02`.

#### Scenario: Correo del aval final

- **WHEN** abre la pestaña "Enviar" de "Biblioteca: aval final" con el nombre "Ana Pérez" en el perfil
- **THEN** ve el destinatario md.paredes@uta.edu.ec y el asunto "Aval Final - Trabajo de Titulación Ana Pérez".

#### Scenario: Trabajo ya subido en las firmas

- **WHEN** registró el trabajo con todas las firmas como resultado del trámite de firmas
- **THEN** "Biblioteca: aval final" lo muestra ya incluido en Preparar.
