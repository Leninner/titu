## Context

Los cuatro trámites de la etapa Biblioteca ya existen (`biblioteca-revision`, `biblioteca-firma-estudiante`, `biblioteca-firmas-docentes`, `biblioteca-decanato`) y el estudiante describió el proceso real (fuente `BIB-02`). El borrador de correo de un trámite no tiene destinatario y arma el asunto con el título del trámite.

## Decisions

- **Se conservan los cuatro identificadores.** Cambian título, requisitos y guía, pero no el id, así que el avance guardado, los respaldos y las dependencias siguen valiendo sin migración. Renombrarlos obligaría a migrar tareas y envíos.
- **Correo propio por trámite.** `WorkflowDefinition.submissionEmail` (`to`, `subject`, `purpose`) lo usa `buildSubmissionEmail`; el compositor muestra "Para" con su botón de copiar y pide adjuntar el PDF en lugar del ZIP. Los demás trámites no cambian.
- **El asunto del aval inicial** es "Aval Inicial - Trabajo de Titulación {nombre}", por simetría con el del aval final que dio el estudiante. Es una decisión de la aplicación, no una regla de Biblioteca.
- **El aval inicial es una etapa del trabajo.** Lo que devuelve Biblioteca es el propio trabajo firmado por ella, así que se guarda en la nueva tarjeta `tesis-aval-inicial` de "Tu trabajo" y sobre él se recogen las firmas.
- **Firmas sin paso Enviar.** `collectsSignatures` quita el paso Enviar y la captura de respuesta: Preparar lista las cuatro firmas para marcarlas y Resultado recibe el trabajo con todas las firmas (`tesis-decanato`, que ahora se llama "Trabajo con todas las firmas"). Al ser un resultado, se encadena solo como requisito del aval final y de la solicitud de fecha.
- **Oficio al Decano.** Plantilla editable `oficio-firma-decano` (fuente `EST-02`, redactada en la aplicación porque no hay formato oficial), con correo a decanato.fisei@uta.edu.ec y la cédula unida al PDF, igual que la solicitud de habilitantes. El botón "Solicitar" va junto a la casilla "Firma del Decano", así que las casillas admiten ahora el mismo botón que las tarjetas.
- **`tesis-firmas-docentes` deja de pedirse.** Los archivos ya guardados en esa tarjeta se conservan en Documentos.

## Risks

- Quien ya completó "firmas del tutor y de los calificadores" con el formato anterior conserva el trámite completado sin la firma del Decano marcada.
- El texto del oficio al Decano es un modelo; Decanato puede pedir otro formato.
