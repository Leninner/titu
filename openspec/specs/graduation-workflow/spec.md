# graduation-workflow Specification

## Purpose
TBD - created by archiving change adjunto-cedula-habilitantes. Update Purpose after archive.

## Requirements

### Requirement: Adjuntos del correo de solicitud

El sistema SHALL indicar en el correo de solicitud qué se adjunta en una sola línea, y SHALL NOT presentar como adjuntos del correo los documentos que se unen al PDF de la solicitud. En requisitos habilitantes SHALL unir la cédula guardada al PDF de la solicitud después de la firma, SHALL rotular el botón como "PDF + cédula" y, sin cédula guardada, SHALL mostrar "Falta cédula" con enlace a Documentos. El asunto SHALL ser "Solicitud de certificado de requisitos habilitantes – " seguido del nombre corto del estudiante. Los correos de solicitud SHALL firmar con el nombre corto: primer nombre y primer apellido.

#### Scenario: Copia de cédula en requisitos habilitantes

- **WHEN** el estudiante "Lenin Giovanni Mazabanda Pullutaxi", con su cédula guardada, abre "Solicitar" en la tarjeta "Requisitos habilitantes"
- **THEN** el asunto termina en "– Lenin Mazabanda", el correo no muestra una sección "Adjuntos", indica que se adjunta la solicitud firmada en PDF, y el botón dice "PDF + cédula".

#### Scenario: PDF con la cédula unida

- **WHEN** descarga "PDF + cédula"
- **THEN** el PDF contiene la solicitud seguida de las páginas de la cédula.

#### Scenario: Descargar la cédula guardada

- **WHEN** necesita la cédula como archivo aparte
- **THEN** la descarga desde Documentos con su nombre original; el correo de solicitud no la ofrece como adjunto.

#### Scenario: Cédula sin subir

- **WHEN** no tiene la cédula en Documentos
- **THEN** el botón dice "PDF", aparece "Falta cédula" enlazado a Documentos y el PDF se descarga solo con la solicitud.

#### Scenario: Correo sin adjuntos

- **WHEN** abre "Solicitar" en la tarjeta "Aval de informes"
- **THEN** el correo no muestra avisos de anexos.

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

### Requirement: Paquete ZIP numerado

El sistema SHALL numerar los archivos del paquete ZIP según el orden de los requisitos del trámite y SHALL nombrarlos con el nombre estándar del requisito cuando existe, sin tomar en cuenta el nombre original. Fuente: instrucciones de envío de la Unidad de Titulación (documentos numerados en el orden establecido).

#### Scenario: Designación de calificadores del Proyecto

- **WHEN** descarga el ZIP de "Designación de calificadores del Proyecto" con todos los requisitos y cinco informes mensuales
- **THEN** el ZIP contiene "1. Solicitud calificación del informe final.pdf", "2. Copia de cédula y papeleta de votación.pdf", "3. Informe de cumplimiento del 100% coordinador empresarial.pdf", "4. Informe de cumplimiento del 100 % docente tutor.pdf", "5. Informe mensual 1.pdf" a "9. Informe mensual 5.pdf", "10. Aval de informes mensuales e informe final.pdf", "11. Informe de un sistema de similitud autorizado por la universidad.pdf", "12. Copia de la resolución de aprobación de modalidad y tema.pdf", "13. Certificado de folio y matrícula.pdf" y "14. Trabajo de titulación.pdf".

#### Scenario: Sin informe empresarial

- **WHEN** el estudiante no tiene empresa
- **THEN** la numeración continúa sin hueco: el informe del tutor es el número 3.

#### Scenario: Requisito sin nombre estándar

- **WHEN** el trámite no declara un nombre estándar para un requisito
- **THEN** el archivo conserva su nombre original con su número.

#### Scenario: Correo con los mismos nombres

- **WHEN** revisa el correo preparado
- **THEN** la lista de adjuntos coincide con los nombres del ZIP.

### Requirement: Anexo 11 editable opcional

El sistema SHALL ofrecer el Anexo 11 editable de "Informe final de avance del tutor" solo como ayuda y SHALL NOT exigirlo para completar el trámite. El sistema SHALL exigir el Anexo 11 firmado por el tutor, subido en Resultado y con la firma confirmada. Fuente: `UT-03`.

#### Scenario: Completar sin el borrador

- **WHEN** el estudiante no creó el Anexo 11 en la aplicación y sube en Resultado el Anexo 11 firmado con la firma confirmada
- **THEN** puede completar el trámite.

#### Scenario: Firma sin confirmar

- **WHEN** el Anexo 11 subido en Resultado no tiene la firma confirmada
- **THEN** el botón "Completar trámite" sigue deshabilitado.

### Requirement: Trabajo en empresa por defecto

El sistema SHALL crear los perfiles nuevos con "El trabajo se realiza en una empresa" marcado, para que el requisito "Empresa al 100 %" se muestre desde el inicio, y SHALL permitir desmarcarlo en Ajustes sin cambiar los perfiles ya guardados.

#### Scenario: Perfil nuevo

- **WHEN** un estudiante de Proyecto crea su perfil sin tocar la opción de empresa
- **THEN** la designación de calificadores del Proyecto pide "Empresa al 100 %".

#### Scenario: Sin empresa

- **WHEN** el estudiante desmarca "El trabajo se realiza en una empresa" en Ajustes
- **THEN** la designación de calificadores del Proyecto ya no pide "Empresa al 100 %".

### Requirement: Envío directo en la designación de calificadores

En "Designación de calificadores del Proyecto" y "Designación de calificadores del Artículo", el sistema SHALL mostrar en el paso Enviar el botón "Copiar mensaje" y a su lado "Descargar ZIP" con los documentos seleccionados, y SHALL NOT mostrar "Copiar correo completo" ni "Confirmar envío". El paso Enviar SHALL mostrarse completo por defecto, de modo que Resultado sea el siguiente paso cuando Preparar está listo.

#### Scenario: Copiar el mensaje y descargar el ZIP

- **WHEN** el estudiante abre Enviar en la designación de calificadores
- **THEN** ve "Copiar mensaje" y "Descargar ZIP" juntos, y no ve "Copiar correo completo" ni "Confirmar envío".

#### Scenario: Enviar completo por defecto

- **WHEN** Preparar está listo en la designación de calificadores
- **THEN** la pestaña Enviar aparece como lista y el trámite se abre en Resultado sin registrar un envío.

### Requirement: Copiar mensaje y descargar ZIP en todos los envíos

En el paso Enviar de cualquier trámite, el sistema SHALL mostrar el botón "Copiar mensaje" y a su lado "Descargar ZIP" con los documentos seleccionados, y SHALL NOT mostrar "Copiar correo completo" ni "Solo el mensaje". Los trámites sin envío directo SHALL conservar "Confirmar envío".

#### Scenario: Trámite con confirmación

- **WHEN** el estudiante abre Enviar en "Propuesta y aprobación de modalidad"
- **THEN** ve "Copiar mensaje", "Descargar ZIP" y "Confirmar envío", y no ve "Copiar correo completo" ni "Solo el mensaje".

### Requirement: Etapa informativa de calificación

Para Proyecto de Investigación y Artículo Académico, el sistema SHALL mostrar después de la designación de calificadores un solo paso informativo "Designación y calificación" con una línea de tiempo de la solicitud (18/11/2026), la sesión de Consejo (19/11/2026, adelantada del 20/11 por el feriado), la resolución (23/11/2026), la notificación (hasta el 24/11/2026) y la entrega de notas (hasta el 4/12/2026), marcando los hitos que ya pasaron, y debajo las notas de los dos calificadores. El paso SHALL NOT pedir documentos ni ofrecer completarlo. SHALL mostrarse "Aún no empieza" mientras la solicitud no está lista; "Esperando al Consejo", con la fecha de la sesión, cuando la solicitud está lista; "Calificando", con la fecha de entrega de notas, cuando hay notificación o alguna nota registrada en la designación o ya pasó la fecha de notificación; y completado cuando la designación está completada. SHALL permitir registrar las notas en la designación cuando la solicitud está lista y, con las dos notas, mostrar el promedio sobre 10 indicando si alcanza 7. El modal del paso SHALL NOT ofrecer "Ver detalle". Fuentes: `UT-16`, `UT-17`, `CAL-01`, `CAL-02`.

#### Scenario: Calificadores revisando

- **WHEN** la notificación o una nota están registradas y la designación no está completada
- **THEN** el paso aparece "Calificando" con la fecha límite del 4/12/2026.

#### Scenario: Notas recibidas

- **WHEN** la designación de calificadores está completada con las dos notas
- **THEN** el paso aparece completado.

#### Scenario: Registrar una nota en el modal

- **WHEN** el estudiante escribe 8,5 como nota del primer calificador en el modal del paso
- **THEN** la nota queda guardada en la designación y el promedio sigue oculto hasta tener la segunda nota.

#### Scenario: Promedio aprobado

- **WHEN** las notas registradas son 8 y 9
- **THEN** el paso muestra el promedio 8,5 e indica volver a Biblioteca.

#### Scenario: Promedio menor a 7

- **WHEN** las notas registradas son 6 y 7
- **THEN** el paso muestra el promedio 6,5 y avisa que la Unidad de Titulación convoca a calificadores, tutor y estudiante.

#### Scenario: Solicitud sin preparar

- **WHEN** Preparar de la designación no está listo
- **THEN** el paso aparece "Aún no empieza" con la sesión de Consejo del 19/11/2026, muestra la línea de tiempo y las notas aparecen bloqueadas.

#### Scenario: Esperando al Consejo

- **WHEN** Preparar de la designación está listo, sin notificación ni notas, el 18/11/2026
- **THEN** el paso aparece "Esperando al Consejo" con la sesión del 19/11/2026 y la solicitud marcada como hito de hoy.

### Requirement: Regreso a Biblioteca con las notas

El sistema SHALL bloquear "Biblioteca: aval inicial" hasta que la revisión inicial y la designación y calificación estén completadas, y SHALL indicar que el aval inicial se pide con las notas de los calificadores y el trabajo corregido. Fuentes: `UT-22`, `UT-23`, `BIB-02`.

#### Scenario: Sin notas

- **WHEN** la revisión inicial de Biblioteca está completada pero faltan las notas
- **THEN** "Biblioteca: aval inicial" sigue bloqueada y lista "Designación y calificación" como pendiente.

### Requirement: Nota de vigencia del no adeudar

El sistema SHALL mostrar el aviso de vigencia del no adeudar como un chip con ícono y texto corto, solo donde aplica: en el trámite "Formulario de no adeudar", "Vale 30 días"; en la solicitud de día y hora, "Vigente al enviar". El detalle SHALL quedar en un tooltip. SHALL NOT mostrar el aviso en aptitud legal. Fuente: `UT-20`, `UT-21`.

#### Scenario: Nota en la petición de día y hora

- **WHEN** el estudiante abre el trámite de solicitud de día y hora de sustentación
- **THEN** la tarjeta "Formulario de no adeudar" muestra el chip "Vigente al enviar".

#### Scenario: Nota en el trámite propio

- **WHEN** abre el trámite "Formulario de no adeudar"
- **THEN** la tarjeta muestra el chip "Vale 30 días".

### Requirement: Guía del Sistema Integrado para no adeudar

La guía del trámite "Formulario de no adeudar" SHALL indicar el acceso a servicios.uta.edu.ec/SistemaIntegrado con el correo institucional sin @uta.edu.ec, la ruta Gestión › Formularios de No Adeudar › Gestión solicitud › Registrar solicitud, el seguimiento en Avance y que se descarga en estado Finalizado con las cuatro columnas en SI. SHALL incluir los contactos: Secretaría de Facultad (ddlm.montenegro@uta.edu.ec) para solicitudes por error, Financiero (3730260 / 3730261) para órdenes de pago y DITIC para el acceso. Fuente: `UT-20`.

#### Scenario: Ruta del sistema

- **WHEN** abre "Cómo se tramita" en "Formulario de no adeudar"
- **THEN** ve la ruta de menús, la condición de descarga y los tres contactos.

### Requirement: Páginas preliminares del Proyecto

Las tarjetas del trabajo del Proyecto de Investigación en la revisión de Biblioteca y en la solicitud de día y hora SHALL ofrecer un desplegable "Páginas obligatorias" con: portada, aprobación del tutor, autoría, derechos de autor, aprobación del tribunal, dedicatoria (opcional), agradecimiento (opcional), índice general, índice de tablas y figuras, y resumen/abstract de máximo una página. Fuente: `UT-23`.

#### Scenario: Lista desplegable

- **WHEN** un estudiante de Proyecto abre la revisión de Biblioteca
- **THEN** la tarjeta "Trabajo sin firmas" ofrece "Páginas obligatorias" con las diez páginas.

### Requirement: Rúbricas de calificación

La guía de "Designación y calificación" SHALL mostrar la rúbrica del Anexo 12 (marco teórico 2, metodología 2,5, resultados y discusión 2,5, conclusiones y recomendaciones 2, referencias y anexos 1; total 10), y la de "Sustentación o incorporación" SHALL mostrar la del Anexo 16 (sustentación 7, recursos visuales y tecnológicos 1,5, expresión oral 1,5; total 10). Fuente: `UT-17`, `UT-27`.

#### Scenario: Rúbrica del Anexo 12

- **WHEN** abre "Designación y calificación"
- **THEN** ve los cinco criterios con su puntaje máximo y el total de 10.

### Requirement: Revisión de borradores en los formatos del trámite

El sistema SHALL mostrar, en los formatos que se abren desde un trámite, un aviso cuando el borrador quedó marcado para revisión por un cambio del perfil, con la acción "Actualizar datos y revisar campos" que copia el perfil actual al borrador y retira la marca.

#### Scenario: Borrador marcado tras cambiar el tema

- **WHEN** el estudiante cambia el tema del perfil y abre la solicitud de requisitos habilitantes
- **THEN** ve el aviso de revisión con la acción "Actualizar datos y revisar campos".

#### Scenario: Descargar tras revisar

- **WHEN** pulsa "Actualizar datos y revisar campos" y luego descarga el PDF
- **THEN** el aviso desaparece y el PDF se genera sin el error de revisión.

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

### Requirement: Migración de archivos a un archivo por documento

El sistema SHALL migrar el expediente y los respaldos repartiendo los archivos del trabajo según el trámite que los usa, dejando un archivo por documento, conservando los archivos de los envíos registrados y liberando los archivos sin uso.

#### Scenario: Trabajo firmado subido en la firma de Decanato

- **WHEN** un expediente tiene en "Trabajo de titulación" una versión sin firmas usada en la revisión de Biblioteca y una firmada usada en la firma de Decanato
- **THEN** tras migrar, "Trabajo sin firmas" muestra la primera, "Trabajo firmado por Decanato" la segunda y cada trámite sigue completo.

#### Scenario: Versiones antiguas

- **WHEN** un documento tiene tres versiones y solo la primera forma parte de un envío
- **THEN** tras migrar conserva la primera para el envío y la más reciente como archivo actual, y la intermedia se elimina con su blob.

#### Scenario: Restaurar un respaldo antiguo

- **WHEN** restaura un respaldo con varias versiones por documento
- **THEN** el expediente restaurado cumple las mismas reglas.

### Requirement: Fechas del no adeudar en el trámite

Al subir el formulario de no adeudar en PDF, el sistema SHALL registrar como emisión la mayor fecha «FECHA: dd/mm/aaaa» de su texto. Subir el archivo SHALL bastar para que la tarjeta muestre "Listo", sin confirmar firmas ni registrar fechas. La tarjeta SHALL mostrar la emisión y el vencimiento (emisión + 30 días) como chips y SHALL permitir agregar o cambiar la emisión, guardándola en una nueva versión del mismo documento. El sistema SHALL NOT pedir ni guardar un vencimiento impreso. Si el vencimiento es anterior a la fecha de ingreso de la solicitud de día y hora, la tarjeta SHALL mostrar "Vencido". Fuentes: `UT-20`, `UT-21`.

#### Scenario: Fecha leída del PDF

- **WHEN** el estudiante sube el formulario del Sistema Integrado con «FECHA: 19/11/2026» en la cabecera y fechas del 17 y 18/11/2026 en las dependencias
- **THEN** la emisión queda registrada el 19/11/2026 y la tarjeta muestra "Vence 19 dic".

#### Scenario: Archivo sin fecha

- **WHEN** el estudiante sube el formulario de no adeudar en su trámite sin que se lea una fecha
- **THEN** la tarjeta muestra "Listo" con el chip "Agregar emisión" y "Completar trámite" se habilita.

#### Scenario: Fecha registrada

- **WHEN** el estudiante registra la emisión desde el chip de la tarjeta
- **THEN** la tarjeta muestra la emisión y su vencimiento.

### Requirement: Faltantes visibles en el resultado

Cuando "Completar trámite" está deshabilitado por el resultado, el paso de resultado SHALL listar bajo "Falta para completar" cada faltante del resultado.

#### Scenario: Resultado incompleto

- **WHEN** el resultado del trámite no tiene su archivo
- **THEN** el paso de resultado lista "Adjuntar: <documento>" bajo "Falta para completar".

### Requirement: Un oficio de calificación por calificador

El sistema SHALL pedir las calificaciones en dos tarjetas separadas, "Oficio del primer calificador" y "Oficio del segundo calificador", cada una con un solo archivo, indicando que cada calificador consigna su nota en un oficio o memorando propio. SHALL exigir las dos en el resultado de la designación de calificadores de Proyecto y de Artículo, en el resultado de la recalificación del Proyecto y en el certificado de aptitud legal. Responsables: calificadores (emiten), estudiante (registra). Fuente: `UT-17`, `UT-21` y los oficios Quipux de consignación aportados por el estudiante.

#### Scenario: Sin oficios

- **WHEN** el estudiante abre el resultado de la designación sin archivos
- **THEN** ve las dos tarjetas en "Pendiente", cada una con su botón "Subir archivo", y el trámite lista "Adjuntar: Oficio del primer calificador" y "Adjuntar: Oficio del segundo calificador".

#### Scenario: Un solo oficio

- **WHEN** el estudiante adjunta con firmas solo el oficio del primer calificador
- **THEN** su tarjeta muestra "Listo", la del segundo sigue "Pendiente" y el trámite lista solo "Adjuntar: Oficio del segundo calificador".

#### Scenario: Dos oficios

- **WHEN** el estudiante adjunta los dos oficios con firmas
- **THEN** las dos tarjetas muestran "Listo" y ninguna aparece como faltante.

#### Scenario: Oficio sin firma confirmada

- **WHEN** un oficio está adjunto sin las firmas confirmadas
- **THEN** su tarjeta muestra "Confirmar firma".

#### Scenario: Expediente con dos oficios en una tarjeta

- **WHEN** un expediente o respaldo tiene dos oficios en la tarjeta anterior "Oficios de calificación"
- **THEN** tras migrar, el más antiguo queda en "Oficio del primer calificador", el otro en "Oficio del segundo calificador" y los trámites que los usaban siguen completos.

### Requirement: Aval inicial de Biblioteca por correo

El sistema SHALL pedir en "Biblioteca: aval inicial" el trabajo con las páginas 3 y 4 (derechos de autor y autoría) firmadas por el estudiante, SHALL preparar el correo a md.paredes@uta.edu.ec con el asunto "Aval Inicial - Trabajo de Titulación {nombre}" y SHALL registrar como resultado el trabajo que Biblioteca devuelve firmado, avisando que esa firma no se ve en el documento. Fuente: `BIB-02`; el asunto es una decisión de la aplicación.

#### Scenario: Correo del aval inicial

- **WHEN** abre la pestaña "Enviar" de "Biblioteca: aval inicial"
- **THEN** ve el destinatario md.paredes@uta.edu.ec con su botón de copiar, el asunto "Aval Inicial - Trabajo de Titulación" seguido de su nombre y la indicación de adjuntar el PDF sin comprimir.

#### Scenario: Resultado del aval inicial

- **WHEN** abre la pestaña "Resultado" de "Biblioteca: aval inicial"
- **THEN** ve la tarjeta "Trabajo con aval inicial" para subir el documento que devolvió Biblioteca.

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

### Requirement: Aval final de Biblioteca por correo

El sistema SHALL pedir en "Biblioteca: aval final" el trabajo con todas las firmas, SHALL preparar el correo a md.paredes@uta.edu.ec con el asunto "Aval Final - Trabajo de Titulación {nombre}" y SHALL registrar como resultado el aval final de Biblioteca, que deja el trabajo listo para el repositorio de la UTA. Fuente: `BIB-02`.

#### Scenario: Correo del aval final

- **WHEN** abre la pestaña "Enviar" de "Biblioteca: aval final" con el nombre "Ana Pérez" en el perfil
- **THEN** ve el destinatario md.paredes@uta.edu.ec y el asunto "Aval Final - Trabajo de Titulación Ana Pérez".

#### Scenario: Trabajo ya subido en las firmas

- **WHEN** registró el trabajo con todas las firmas como resultado del trámite de firmas
- **THEN** "Biblioteca: aval final" lo muestra ya incluido en Preparar.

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

### Requirement: Correo completo de la solicitud de fecha de sustentación

El correo de un trámite con nombres estándar SHALL listar todos los documentos obligatorios del trámite para la modalidad del estudiante, numerados en el orden del ZIP; el documento sin nombre estándar SHALL aparecer con su etiqueta. En la solicitud de fecha de sustentación todos los documentos SHALL tener nombre estándar, salvo el trabajo final, que SHALL conservar en el ZIP su nombre original. Fuente: Anexo 14 (UT-22, UT-23, UT-24).

#### Scenario: Proyecto de Investigación con empresa

- **WHEN** el estudiante de Proyecto de Investigación con empresa revisa el correo de la solicitud de fecha de sustentación
- **THEN** la lista tiene quince documentos: empieza con "1. Solicitud de sustentación oral del trabajo de titulación" y "2. Certificado de aptitud legal", y termina con "14. Trabajo final firmado" y "15. Aval final de Biblioteca".

#### Scenario: Examen complexivo

- **WHEN** el estudiante de examen complexivo revisa el correo
- **THEN** la lista empieza con "1. Solicitud de incorporación" y termina con "10. Copia de la resolución de aprobación de modalidad y tema".
