## MODIFIED Requirements

### Requirement: Firmas en orden con oficio al Decano

El sistema SHALL reunir en "Biblioteca: firmas del tutor, calificadores y Decano" las firmas del tutor, del primer calificador, del segundo calificador y del Decano, en ese orden, en una sola vista sin pasos, junto a la carga del trabajo con todas las firmas. SHALL permitir marcar cada firma o todas a la vez, tanto en el trámite como en el modal del mapa, y guardar cada marca al instante. SHALL nombrar siempre al Decano como "Ing. Franklin Oswaldo Mayorga Mayorga, Mg." en la lista y como destinatario de los oficios dirigidos al Decano. SHALL ofrecer un oficio al Decano que se descarga unido a la cédula, con el correo a decanato.fisei@uta.edu.ec y el texto indicado por el estudiante. Fuentes: `BIB-02`, `EST-02`.

#### Scenario: Firmas y trabajo firmado en una vista

- **WHEN** abre "Biblioteca: firmas del tutor, calificadores y Decano"
- **THEN** no ve pestañas: ve las cuatro firmas en orden con su avance y la tarjeta "Trabajo con todas las firmas" para subir el archivo.

#### Scenario: Marcar todas las firmas

- **WHEN** pulsa "Marcar todas" en el trámite o en el modal del mapa
- **THEN** las cuatro firmas quedan registradas y guardadas, y el avance muestra "4 de 4".

#### Scenario: Subir el trabajo firmado desde el modal

- **WHEN** abre el trámite desde el mapa
- **THEN** el modal muestra la lista de firmas marcable y la tarjeta para subir "Trabajo con todas las firmas", y ofrece "Completar trámite" cuando no falta nada.

#### Scenario: Oficio al Decano

- **WHEN** pulsa "Solicitar" junto a "Firma del Decano"
- **THEN** ve el correo a decanato.fisei@uta.edu.ec, que saluda al señor Decano y pide su firma electrónica en la Aprobación del Tribunal de Grado (página 5), y el oficio dirigido a "Ing. Franklin Oswaldo Mayorga Mayorga, Mg.", con el aviso de la cédula si aún no está en Documentos.

#### Scenario: Falta una firma

- **WHEN** marca las firmas del tutor y de los calificadores pero no la del Decano
- **THEN** el trámite lista "Firma del Decano" como pendiente y no se puede completar.
