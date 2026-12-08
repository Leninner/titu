## Decisions

- Los documentos de aptitud legal se declaran como requisitos propios de `dia-hora`, con las mismas categorías de Documentos que `aptitud-legal-*`. Así el estudiante reutiliza el archivo ya subido sin volver a cargarlo, que es lo que exige la nota "deben ser los mismos documentos".
- Orden de los requisitos, tomado del Anexo 14 (UT-22, UT-23, UT-24) y de un paquete aceptado del período anterior: solicitud, certificado de aptitud legal, cédula y papeleta, récord académico, requisitos habilitantes, no adeudar, oficios de los calificadores, título de bachiller, resoluciones, designación de calificadores, informe de la empresa, informe final del tutor, trabajo final y aval final de Biblioteca.
- El informe final del tutor no está enumerado en el Anexo 14, pero se presentó para la aptitud legal (UT-21) y el paquete aceptado lo incluye; se pide en Proyecto y Artículo. Discrepancia registrada: la fuente escrita no lo nombra.
- El no adeudar es el único documento de aptitud legal que puede cambiar: debe estar vigente al ingresar la solicitud (UT-21). Conserva el aviso "Vigente al enviar".
- En `dia-hora` el récord académico y los requisitos habilitantes no ofrecen "Solicitar": ya se obtuvieron para la aptitud legal.
- Se elimina `dayHourGaps`. La igualdad de documentos queda cubierta por compartir categoría con la aptitud legal.
- `submissionEntries` agrupa con `taskInputs`, no con todos los requisitos de la definición: los requisitos de otras modalidades comparten categoría y duplicaban el archivo en el ZIP y en el correo.
