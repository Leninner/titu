## ADDED Requirements

### Requirement: Documentos de aptitud legal en la solicitud de fecha de sustentación

La solicitud de fecha de sustentación o incorporación SHALL pedir, después del certificado de aptitud legal, cada documento presentado para obtenerlo: cédula y papeleta de votación, récord académico, requisitos habilitantes y formulario de no adeudar vigente. En Proyecto de Investigación y Artículo SHALL pedir además los oficios de los dos calificadores y el Anexo 11 (informe final del tutor); en examen complexivo, el informe de asistencia a las tutorías y las resoluciones del examen. Cada documento SHALL tomarse de la misma tarjeta de Documentos que usó la aptitud legal y SHALL llevar nombre estándar en el ZIP, que SHALL incluir cada archivo una sola vez, según los requisitos de la modalidad del estudiante. El sistema SHALL NOT exigir el Anexo 15 ni las versiones exactas del envío de aptitud legal. Responsable: estudiante; destinatario: Consejo Directivo por informacion.fisei@uta.edu.ec. Fuente: Anexo 14 (UT-22, UT-23, UT-24) y Anexo 15 (UT-21). Discrepancia: el Anexo 14 no enumera el informe final del tutor; se pide porque fue presentado para la aptitud legal y consta en un paquete aceptado del período anterior.

#### Scenario: Proyecto de Investigación con empresa

- **WHEN** el estudiante de Proyecto de Investigación con empresa abre la solicitud de fecha de sustentación
- **THEN** los documentos se piden en este orden: Anexo 14, certificado de aptitud legal, cédula y papeleta, récord académico, requisitos habilitantes, no adeudar, oficio del primer calificador, oficio del segundo calificador, título de bachiller, resoluciones de modalidad y tema, designación de calificadores, informe de la empresa al 100 %, Anexo 11, trabajo final firmado y aval final de Biblioteca.

#### Scenario: Examen complexivo

- **WHEN** el estudiante de examen complexivo abre la solicitud
- **THEN** después del no adeudar se piden el informe de asistencia y las resoluciones del examen, y no se piden oficios de calificadores, Anexo 11, trabajo final ni aval de Biblioteca.

#### Scenario: Archivos ya subidos

- **WHEN** el estudiante ya subió su cédula, récord académico, requisitos habilitantes y oficios de calificadores para la aptitud legal
- **THEN** la solicitud ofrece esos mismos archivos sin volver a subirlos.

#### Scenario: Sin envío de aptitud legal registrado

- **WHEN** todos los documentos de la solicitud están listos y no hay un envío de aptitud legal registrado
- **THEN** la solicitud queda lista para enviar, sin pedir "versiones exactas".

#### Scenario: Nombres en el ZIP

- **WHEN** descarga el ZIP de la solicitud del Proyecto
- **THEN** contiene "3. Copia de cédula y papeleta de votación", "4. Certificado de récord académico", "5. Certificación de requisitos habilitantes", "6. Formulario único de no adeudar", "7. Nota del primer calificador" y "8. Nota del segundo calificador", cada uno con su extensión, y el Anexo 14 y el trabajo final aparecen una sola vez.
