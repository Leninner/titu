## Context

`solicitud-habilitantes` (fuente `EST-01`) ya genera una carta al Coordinador de Carrera con correo propio y la cédula unida al PDF mediante `letterAppendices`. El requisito `record` de aptitud legal es una tarjeta de archivo sin plantilla ni correo.

## Decisions

- **Plantilla nueva, no un cambio a la existente.** `solicitud-habilitantes-record` (fuente `EST-03`, redactada en la aplicación porque no hay formato oficial) reutiliza los campos, el destinatario y la firma de `solicitud-habilitantes`. La solicitud original sigue igual porque la usan la propuesta y el cambio de modalidad, donde el récord no se pide.
- **Un solo oficio en las dos tarjetas de aptitud legal.** "Récord académico" y "Requisitos habilitantes" abren la misma plantilla, así que comparten borrador y el estudiante envía una sola carta. Por indicación del estudiante, el oficio explica que el récord del sistema no sirve por estar en proceso de titulación.
- **Las cartas al Coordinador se listan en `coordinatorTemplateIds`**, igual que `deanTemplateIds`, para que el registro de plantillas no compare identificadores sueltos.
- **Correo a informacion.fisei@uta.edu.ec**, como el resto de solicitudes, con el asunto "Solicitud de requisitos habilitantes y récord académico – {nombre corto}".
- **La cédula se une al PDF** con el mismo `letterAppendices` de habilitantes: botón "PDF + cédula" y aviso "Falta cédula" si no está en Documentos.

## Risks

- El texto del oficio es un modelo; Coordinación puede pedir otro formato.
