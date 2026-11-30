## MODIFIED Requirements

### Requirement: Firmas en orden con oficio al Decano

El sistema SHALL reunir en "Biblioteca: firmas del tutor, calificadores y Decano" las firmas del tutor, del primer calificador, del segundo calificador y del Decano, en ese orden, SHALL pedir el trabajo con todas las firmas, SHALL NOT mostrar un paso Enviar y SHALL ofrecer un oficio al Decano que se descarga unido a la cédula, con el correo a informacion.fisei@uta.edu.ec. Fuentes: `BIB-02`, `EST-02`.

#### Scenario: Firmas en orden

- **WHEN** abre "Biblioteca: firmas del tutor, calificadores y Decano"
- **THEN** ve solo "Preparar", con las cuatro firmas listadas en orden, y "Resultado", con la tarjeta "Trabajo con todas las firmas".

#### Scenario: Oficio al Decano

- **WHEN** pulsa "Solicitar" junto a "Firma del Decano"
- **THEN** ve el correo a informacion.fisei@uta.edu.ec y el oficio dirigido al Decano, con el aviso de la cédula si aún no está en Documentos.

#### Scenario: Falta una firma

- **WHEN** marca las firmas del tutor y de los calificadores pero no la del Decano
- **THEN** el trámite lista "Firma del Decano" como pendiente y no se puede completar.

