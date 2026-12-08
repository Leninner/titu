## Decisions

- Nombres estándar tomados del Anexo 14 (UT-22, UT-23, UT-24): "Solicitud de sustentación oral del trabajo de titulación" ("Solicitud de incorporación" en complexivo), "Certificado de aptitud legal", "Certificado de registro de título de bachiller", "Copia de la resolución de aprobación de modalidad y tema", "Copia de la resolución de designación de calificadores", "Carta de compromiso empresarial de haber concluido el trabajo al 100 %" y "Aval final de Biblioteca".
- El trabajo final no recibe nombre estándar: el Anexo 14 pide nombrarlo con apellidos, nombres y cédula, y así llega de Biblioteca.
- `buildSubmissionEmail` lista todos los requisitos obligatorios con archivo si alguno tiene nombre estándar, con `submissionName ?? label`. Antes omitía en silencio los que no lo tenían, aunque sí iban en el ZIP.
