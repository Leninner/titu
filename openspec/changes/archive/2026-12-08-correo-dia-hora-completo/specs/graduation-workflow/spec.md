## ADDED Requirements

### Requirement: Correo completo de la solicitud de fecha de sustentación

El correo de un trámite con nombres estándar SHALL listar todos los documentos obligatorios del trámite para la modalidad del estudiante, numerados en el orden del ZIP; el documento sin nombre estándar SHALL aparecer con su etiqueta. En la solicitud de fecha de sustentación todos los documentos SHALL tener nombre estándar, salvo el trabajo final, que SHALL conservar en el ZIP su nombre original. Fuente: Anexo 14 (UT-22, UT-23, UT-24).

#### Scenario: Proyecto de Investigación con empresa

- **WHEN** el estudiante de Proyecto de Investigación con empresa revisa el correo de la solicitud de fecha de sustentación
- **THEN** la lista tiene quince documentos: empieza con "1. Solicitud de sustentación oral del trabajo de titulación" y "2. Certificado de aptitud legal", y termina con "14. Trabajo final firmado" y "15. Aval final de Biblioteca".

#### Scenario: Examen complexivo

- **WHEN** el estudiante de examen complexivo revisa el correo
- **THEN** la lista empieza con "1. Solicitud de incorporación" y termina con "10. Copia de la resolución de aprobación de modalidad y tema".
