import type { GuideIcon, Modality, Requirement, WorkflowDefinition } from '../domain/types'
import { dean, deanEmail } from './authorities'

const all: Modality[] = ['research', 'article', 'complexivo']
const work: Modality[] = ['research', 'article']
type Label = string | [label: string, detail: string]
const labelled = (text: Label) =>
  typeof text === 'string' ? { label: text } : { label: text[0], detail: text[1] }
const check = (id: string, text: Label): Requirement => ({ id, ...labelled(text) })
const note = (id: string, text: Label): Requirement => ({ ...check(id, text), text: true, optional: true })
const doc = (id: string, text: Label, category = id, signed = true): Requirement => ({
  id,
  ...labelled(text),
  category,
  signed,
})
const personal = doc('personal', 'Cédula y papeleta de votación', 'personal', false)
const resolution = doc(
  'resolucion',
  ['Resolución de modalidad y tema', 'Resolución de Consejo Directivo que aprueba la modalidad y el tema, con sus modificaciones'],
  'resolucion',
)
const designation = doc(
  'resolucion-designacion',
  ['Designación de calificadores', 'Notificación del Consejo Directivo con los calificadores designados'],
  'resolucion-designacion',
)
const final = doc(
  'final',
  ['Anexo 11 · Informe final', 'Informe final del tutor al 100 %, con las mismas fechas y actividades de los informes mensuales'],
  'final',
)
const monthly = doc('mensual', ['Anexo 5 · Informes mensuales', 'Un informe por mes, firmado por el tutor, con el tema aprobado'], 'mensual')
const thesis = doc(
  'tesis',
  ['Trabajo de titulación', 'PDF con texto seleccionable (OCR)'],
  'tesis',
  false,
)
const business = {
  ...doc(
    'empresa',
    ['Empresa al 100 %', 'Informe de cumplimiento empresarial al 100 %, firmado por el representante de la empresa'],
    'empresa',
  ),
  companyOnly: true,
  template: 'cumplimiento-empresarial',
}
const noDebt = doc('no-adeudar', ['Formulario de no adeudar', 'Vigente: vale 30 días desde su emisión'], 'no-adeudar', false)
const projectPreliminaryPages = {
  title: 'Páginas obligatorias',
  items: [
    'Portada (igual a la pasta)',
    'Aprobación del tutor',
    'Autoría',
    'Derechos de autor',
    'Aprobación del tribunal',
    'Dedicatoria (opcional)',
    'Agradecimiento (opcional)',
    'Índice general',
    'Índice de tablas y figuras',
    'Resumen y abstract (máx. 1 página)',
  ],
}
const legalCertificate = doc(
  'aptitud-legal',
  ['Certificado de aptitud legal', 'Emitido por Secretaría; es distinto de la solicitud Anexo 15'],
  'aptitud-legal',
)
const idCardAppendix = { letterAppendices: [{ label: 'cédula', category: 'personal' }] }
const coordinationRequest = (subject: string, documents: string) => ({
  requestEmail: {
    to: 'informacion.fisei@uta.edu.ec',
    subject: `${subject} – {{nombreCorto}}`,
    paragraphs: [
      'Estimados señores:',
      'Reciban un cordial saludo.',
      `Solicito de la manera más comedida su apoyo con la emisión ${documents}.`,
      'Quedo atento a su confirmación.',
    ],
    attach: 'Solicitud firmada en PDF',
  },
  ...idCardAppendix,
})
const enablingCertificate: Requirement = {
  ...doc('habilitantes', ['Requisitos habilitantes', 'Certificado actualizado, emitido por Coordinación de Carrera'], 'habilitantes'),
  template: 'solicitud-habilitantes',
  ...coordinationRequest('Solicitud de certificado de requisitos habilitantes', 'del certificado de requisitos habilitantes'),
}
const enablingAndRecordRequest = {
  template: 'solicitud-habilitantes-record',
  ...coordinationRequest(
    'Solicitud de requisitos habilitantes y récord académico',
    'del certificado de requisitos habilitantes y de mi récord académico actualizado, ya que el récord que se obtiene del sistema no me sirve por el momento al encontrarme en proceso de titulación',
  ),
}
const academicRecord: Requirement = {
  ...doc('record', ['Récord académico', 'Actualizado y obtenido del sistema, con la matrícula en titulación del período actual con la leyenda «En proceso». Si el del sistema no te sirve porque estás en proceso de titulación, pídelo con «Solicitar» al Coordinador de Carrera por informacion.fisei@uta.edu.ec; el mismo oficio pide los requisitos habilitantes'], 'record'),
  ...enablingAndRecordRequest,
}
const grades = [
  check('grade-1', ['Nota del primer calificador', 'Sobre 10, según su oficio de calificación']),
  check('grade-2', ['Nota del segundo calificador', 'Sobre 10, según su oficio de calificación']),
]
const gradeReport = (id: string, grader: string, extra = '') =>
  doc(id, [`Oficio del ${grader} calificador`, `El oficio o memorando en que consigna su nota, con la rúbrica del Anexo 12${extra}`], id)
const gradeReports = (extra = '') => [gradeReport('notas', 'primer', extra), gradeReport('notas-2', 'segundo', extra)]
// Requests are written and signed by the student.
const request = (id: string, text: Label): Requirement => ({ ...doc(id, text, id), studentSigns: true })
const approvalResolution = doc(
  'resolucion',
  ['Resolución de aprobación', 'Resolución de aprobación de modalidad, propuesta y designación del tutor'],
  'resolucion',
)
const attendance = check('attendance', ['Porcentaje de asistencia', 'Mínimo 70 % de asistencia a la preparación'])
const attendanceReport = doc('asistencia', ['Informe de asistencia', 'Emitido por el tutor'], 'asistencia')
const examResolutions = doc(
  'resolucion-examen',
  ['Resoluciones del examen', 'Incluye las de segunda oportunidad o recalificación, si aplican'],
  'resolucion-examen',
)
const responseCaptures: Requirement = {
  ...doc('respuesta', 'Capturas del correo de respuesta', 'respuesta', false),
  optional: true,
}
const sameAsLegalAptitude = 'presentaste para la aptitud legal'
const legalAptitudeDocuments: Requirement[] = [
  {
    ...personal,
    ...labelled(['Cédula y papeleta de votación', `Las mismas que ${sameAsLegalAptitude}, a color y en un solo archivo`]),
    submissionName: 'Copia de cédula y papeleta de votación',
  },
  {
    ...doc('record', ['Récord académico', `El mismo que ${sameAsLegalAptitude}`], 'record'),
    submissionName: 'Certificado de récord académico',
  },
  {
    ...doc('habilitantes', ['Requisitos habilitantes', `El mismo certificado que ${sameAsLegalAptitude}`], 'habilitantes'),
    submissionName: 'Certificación de requisitos habilitantes',
  },
  {
    ...noDebt,
    ...labelled(['Formulario de no adeudar', 'Vigente a la fecha de ingreso de la solicitud']),
    notice: 'Vigente al enviar',
    submissionName: 'Formulario único de no adeudar',
  },
  ...gradeReports(`; el mismo que ${sameAsLegalAptitude}`).map((report, index) => ({
    ...report,
    modalities: work,
    submissionName: `Nota del ${index ? 'segundo' : 'primer'} calificador`,
  })),
  {
    ...attendanceReport,
    modalities: ['complexivo'],
    submissionName: 'Informe del docente tutor de asistencia a las tutorías',
  },
  {
    ...examResolutions,
    modalities: ['complexivo'],
    submissionName: 'Resolución de aprobación del examen complexivo',
  },
]
const step = (icon: GuideIcon, actor: string, text: string) => ({ icon, actor, text })
const libraryEmail = 'md.paredes@uta.edu.ec'
const libraryFileName = '{{apellidosNombres}} {{cedula}}'
const sendRules = [
  'Solo desde el correo institucional, con los documentos en PDF con OCR, sin unificar, numerados en el orden establecido y en una carpeta comprimida.',
  'Firmas electrónicas o autógrafas, nunca mixtas ni una imagen pegada.',
  'Si falta un requisito, el trámite se devuelve.',
]
const definitions: WorkflowDefinition[] = []
function add(
  definition: Omit<WorkflowDefinition, 'outputs' | 'role'> &
    Partial<Pick<WorkflowDefinition, 'outputs' | 'role'>>,
) {
  definitions.push({
    role: 'Estudiante',
    ...definition,
    outputs: [
      ...(definition.outputs ?? []),
      ...(definition.inPerson || definition.collectsSignatures || definition.informational ? [] : [responseCaptures]),
    ],
  })
}
add({
  id: 'propuesta',
  summary: 'Consigue el aval de tu propuesta, firma el Anexo 1 y envía la solicitud con sus adjuntos a informacion.fisei.',
  title: 'Propuesta y aprobación de modalidad',
  stage: 'propuesta',
  modalities: all,
  sourceIds: ['UT-05', 'UT-07'],
  dependsOn: [],
  requirements: [
    doc(
      'solicitud',
      ['Anexo 1 · Solicitud de modalidad', 'Solicitud de selección de modalidad y presentación de la propuesta, dirigida al Presidente de la Unidad de Titulación y firmada por el estudiante y el tutor sugerido (en complexivo, solo el estudiante)'],
      'solicitud',
    ),
    personal,
    {
      ...doc(
        'avales',
        ['Capturas de los avales', 'Capturas de los correos con el aval del Coordinador de Carrera y del docente miembro de la Unidad de Titulación'],
        'avales',
        false,
      ),
      modalities: work,
    },
    {
      ...doc(
        'compromiso',
        ['Anexo 3 · Compromiso', 'Firmada por el representante de la institución contraparte, con el alcance del trabajo'],
        'compromiso',
      ),
      companyOnly: true,
      modalities: work,
      template: 'anexo-3',
    },
    {
      ...doc(
        'oficio-investigacion',
        ['Oficio de investigación', 'Oficio del Coordinador de la Unidad Operativa de Investigación; solo si el trabajo se vincula a un proyecto de investigación'],
        'oficio-investigacion',
      ),
      modalities: work,
      optional: true,
    },
    {
      ...doc(
        'propuesta-perfil',
        ['Anexo 2 · Propuesta del perfil', 'Propuesta del perfil desarrollada en Diseño de Proyectos con el tutor sugerido'],
        'propuesta-perfil',
        false,
      ),
      modalities: work,
    },
    {
      ...enablingCertificate,
      ...labelled(['Requisitos habilitantes', 'Certificado actualizado; solo si la solicitud se presenta después de la verificación del récord académico']),
      optional: true,
    },
  ],
  outputs: [doc('resolucion', ['Resolución de modalidad y tema', 'Resolución de Consejo Directivo que aprueba la modalidad, la opción, el tutor y el tema'], 'resolucion')],
  guide: {
    steps: [
      step('prepare', 'Estudiante', 'Desarrolla la propuesta del perfil (Anexo 2) en Diseño de Proyectos con tu tutor sugerido.'),
      step('send', 'Estudiante', 'Envíala por correo al Coordinador de Carrera y al docente de la Unidad de Titulación, con copia al tutor, para pedir su aval.'),
      step('review', 'Coordinación y Unidad de Titulación', 'Revisan la propuesta; si hay observaciones, las corriges y la reenvías hasta recibir el aval por correo.'),
      step('sign', 'Estudiante y tutor sugerido', 'Con el aval, firman el Anexo 1 dirigido al Presidente de la Unidad de Titulación.'),
      step('send', 'Estudiante', 'Envía la solicitud con sus adjuntos a informacion.fisei@uta.edu.ec, hasta el fin de los exámenes de recuperación del penúltimo nivel.'),
      step('review', 'Unidad de Titulación', 'Verifica tu récord académico y emite un acuerdo de validación.'),
      step('council', 'Consejo Directivo', 'Aprueba en un máximo de 8 días término; la resolución indica modalidad, opción, tutor y tema.'),
    ],
    notes: [
      'Solo desde el correo institucional, con los documentos sin unificar, numerados en el orden del anexo y en una carpeta comprimida.',
      'Firmas electrónicas o autógrafas, nunca mixtas ni una imagen pegada.',
      'El examen complexivo no lleva firmas de aval ni Anexo 2.',
    ],
  },
  role: 'Estudiante, Unidad de Titulación y Consejo Directivo',
})
add({
  id: 'desarrollo',
  summary: 'Sube el Anexo 5 firmado por tu tutor de cada mes; se completa al tener todos.',
  autoComplete: true,
  title: 'Informes mensuales de avance',
  stage: 'desarrollo',
  modalities: work,
  sourceIds: ['UT-10'],
  dependsOn: ['propuesta'],
  requirements: [monthly],
  guide: {
    steps: [
      step('prepare', 'Tutor', 'Cada mes, el tutor llena el Anexo 5 con las actividades realizadas.'),
      step('sign', 'Tutor', 'Lo firma y lo envía por Quipux a la secretaría de la Unidad de Titulación, con copia al docente responsable.'),
      step('deliver', 'Estudiante', 'Recibes cada informe por correo y lo subes en su mes.'),
    ],
    notes: [
      'Los plazos se cuentan desde la aprobación de la propuesta por el Consejo Directivo.',
      'Todos los informes llevan el tema aprobado; no puede haber documentos con temas distintos.',
    ],
  },
  role: 'Tutor y estudiante',
})
add({
  id: 'informe-final',
  summary: 'Prepara el Anexo 11 con las actividades de tus Anexo 5, envíaselo a tu tutor y sube el firmado.',
  title: 'Informe final de avance del tutor',
  stage: 'desarrollo',
  modalities: work,
  sourceIds: ['UT-03'],
  dependsOn: ['desarrollo'],
  requirements: [
    {
      id: 'anexo-11',
      ...labelled([
        'Anexo 11 · Informe final',
        'Informe final al 100 % con las fechas y actividades de todos los Anexo 5',
      ]),
      category: 'final',
      annex: 'anexo-11',
      optional: true,
    },
  ],
  outputs: [
    doc('final', ['Anexo 11 firmado', 'Firmado por el tutor y enviado por Quipux'], 'final'),
  ],
  guide: {
    steps: [
      step('prepare', 'Estudiante', 'Prepara el Anexo 11 con las fechas y actividades de todos los Anexo 5 y el 100 % de avance.'),
      step('send', 'Estudiante', 'Envíaselo a tu tutor para que lo revise.'),
      step('sign', 'Tutor', 'Lo firma y lo envía por Quipux a la secretaría de la Unidad de Titulación, con copia al docente responsable.'),
      step('deliver', 'Estudiante', 'Recibes el Anexo 11 firmado y lo subes en Resultado.'),
    ],
    notes: [
      'Las fechas y actividades deben coincidir con las de los informes mensuales.',
    ],
  },
  role: 'Tutor',
})
const reviewEndorsement: Requirement = {
  ...doc(
    'aval-informes',
    ['Aval de informes', 'Aval de revisión de los informes mensuales e informe final, emitido por la secretaría de la Unidad de Titulación (titulacion_fisei@uta.edu.ec)'],
    'aval-informes',
  ),
  requestEmail: {
    to: 'titulacion_fisei@uta.edu.ec',
    subject: 'Aval de revisión de informes {{nombres}}',
    paragraphs: [
      'Solicito de la manera más comedida se emita el aval de revisión de los informes mensuales e informe final del trabajo de titulación desarrollado bajo la tutoría del {{tutor}}.',
    ],
    closing: 'Saludos',
  },
}
const enrollment = doc(
  'matricula',
  ['Folio y matrícula', 'Certificado de folio y matrícula del período actual, obtenido del sistema. Si tus datos no están en el sistema, se pide al Coordinador de Carrera'],
  'matricula',
)
const graderOutputs = [designation, ...gradeReports(), ...grades]
add({
  id: 'calificadores-research',
  directSend: true,
  summary: 'Envía el Anexo 10 con tu trabajo terminado y espera a los calificadores y sus notas.',
  title: 'Designación de calificadores del Proyecto',
  stage: 'calificadores',
  modalities: ['research'],
  sourceIds: ['UT-16', 'UT-17', 'UT-21'],
  dependsOn: ['informe-final'],
  requirements: [
    {
      ...request('solicitud-calificadores', ['Anexo 10 · Solicitud', 'Solicitud de designación de calificadores del Proyecto, dirigida al Presidente del Consejo Directivo']),
      template: 'anexo-10-research',
      submissionName: 'Solicitud calificación del informe final',
    },
    {
      ...personal,
      ...labelled(['Cédula y papeleta de votación', 'Actualizadas, legibles y en tamaño real']),
      submissionName: 'Copia de cédula y papeleta de votación',
    },
    { ...business, submissionName: 'Informe de cumplimiento del 100% coordinador empresarial' },
    { ...final, submissionName: 'Informe de cumplimiento del 100 % docente tutor' },
    { ...monthly, submissionName: 'Informe mensual' },
    { ...reviewEndorsement, submissionName: 'Aval de informes mensuales e informe final' },
    {
      ...doc('similitud', ['Informe de similitud', 'Reporte de Turnitin generado desde la cuenta del tutor, con un máximo de 10 %'], 'similitud', false),
      submissionName: 'Informe de un sistema de similitud autorizado por la universidad',
    },
    check('similarity', ['Porcentaje de similitud', 'Máximo 10 %']),
    {
      ...resolution,
      ...labelled(['Resolución de modalidad y tema', 'Resolución de Consejo Directivo de modalidad y tema, con sus cambios']),
      submissionName: 'Copia de la resolución de aprobación de modalidad y tema',
    },
    { ...enrollment, submissionName: 'Certificado de folio y matrícula' },
    { ...thesis, submissionName: 'Trabajo de titulación' },
  ],
  outputs: graderOutputs,
  guide: {
    steps: [
      step('prepare', 'Estudiante', 'Reúne los documentos en PDF con OCR y llena el Anexo 10 dirigido al Presidente del Consejo Directivo.'),
      step('send', 'Tutor', 'Envía el informe de similitud (máximo 10 %) al Consejo Directivo por Quipux y a tu correo.'),
      step('send', 'Estudiante', 'Envía la solicitud a informacion.fisei@uta.edu.ec dentro de las fechas del calendario académico.'),
      step('council', 'Consejo Directivo', 'Designa el par calificador y sus suplentes, al menos uno con pertinencia en el tema, y te notifica.'),
      step('grade', 'Calificadores', 'Cada uno consigna su nota en un oficio propio, con la rúbrica del Anexo 12, dentro de 8 días término.'),
    ],
    notes: [
      ...sendRules,
      'Los trámites se atienden en orden de llegada (Art. 142 del Código Orgánico Administrativo).',
      'Con un promedio menor a 7, la Unidad de Titulación convoca en 5 días término a calificadores, tutor y estudiante; entregas el trabajo corregido en 8 días término y se califica en 5. Si no lo entregas, repruebas la titulación.',
      'Consultas: secretaría de la Unidad de Titulación, titulacion_fisei@uta.edu.ec.',
    ],
  },
  role: 'Estudiante, Consejo Directivo y calificadores',
})
add({
  id: 'calificadores-article',
  directSend: true,
  summary: 'Envía el Anexo 10 con tu artículo aceptado y espera a los calificadores y sus notas.',
  title: 'Designación de calificadores del Artículo',
  stage: 'calificadores',
  modalities: ['article'],
  sourceIds: ['UT-15', 'UT-17', 'UT-21'],
  dependsOn: ['informe-final'],
  requirements: [
    {
      ...request('solicitud-calificadores', ['Anexo 10 · Solicitud', 'Solicitud de designación de calificadores del Artículo, dirigida al Presidente del Consejo Directivo']),
      template: 'anexo-10-article',
    },
    personal,
    doc('publicacion', ['Publicación o aceptación', 'Constancia de publicación o carta de aceptación de la revista'], 'publicacion'),
    monthly,
    final,
    reviewEndorsement,
    { ...resolution, ...labelled(['Resolución de modalidad y tema', 'Resolución de Consejo Directivo de modalidad y tema, con sus cambios']) },
    enrollment,
    { ...thesis, ...labelled(['Artículo académico', 'PDF con texto seleccionable (OCR)']) },
  ],
  outputs: graderOutputs,
  guide: {
    steps: [
      step('prepare', 'Estudiante', 'Reúne los documentos en PDF con OCR y llena el Anexo 10 dirigido al Presidente del Consejo Directivo.'),
      step('send', 'Estudiante', 'Envía la solicitud a informacion.fisei@uta.edu.ec.'),
      step('council', 'Consejo Directivo', 'Designa a dos calificadores y te notifica.'),
      step('grade', 'Calificadores', 'Cada uno consigna su nota en un oficio propio, con la rúbrica del Anexo 12.'),
    ],
    notes: [
      ...sendRules,
      'El tema va en español y en inglés solo si cambió para la publicación en la revista.',
      'La nota mínima es 7, porque el artículo ya cuenta con la carta de aceptación.',
    ],
  },
  role: 'Estudiante, Consejo Directivo y calificadores',
})
add({
  id: 'calificacion',
  informational: {
    stages: [
      { label: 'Esperando al Consejo', keyDate: 'consejo-calificadores' },
      {
        label: 'Calificando',
        keyDate: 'calificaciones-limite',
        reachedWith: [designation.id, ...grades.map((grade) => grade.id)],
        reachedAfter: 'notificacion-calificadores',
      },
    ],
  },
  summary: 'El Consejo designa a tus calificadores y ellos califican tu trabajo; aquí no envías nada.',
  title: 'Designación y calificación',
  stage: 'calificadores',
  modalities: work,
  sourceIds: ['CAL-01', 'CAL-02', 'UT-16', 'UT-17'],
  dependsOn: ['calificadores-research', 'calificadores-article'],
  requirements: [],
  guide: {
    steps: [
      step('council', 'Consejo Directivo', 'Designa a tus dos calificadores y te notifica.'),
      step('grade', 'Calificadores', 'Cada uno califica tu trabajo en un oficio propio, con la rúbrica del Anexo 12.'),
      step('library', 'Estudiante', 'Con las notas, vuelves a Biblioteca por el aval inicial.'),
    ],
    notes: [],
    rubric: {
      title: 'Rúbrica del Anexo 12',
      criteria: [
        { label: 'Marco teórico', points: 2 },
        { label: 'Metodología', points: 2.5 },
        { label: 'Resultados y discusión', points: 2.5 },
        { label: 'Conclusiones y recomendaciones', points: 2 },
        { label: 'Referencias y anexos', points: 1 },
      ],
    },
  },
  role: 'Consejo Directivo y calificadores',
})
add({
  id: 'complexivo',
  summary: 'Asiste a la preparación y rinde el examen; guarda sus resoluciones.',
  title: 'Examen complexivo',
  stage: 'complexivo',
  modalities: ['complexivo'],
  sourceIds: ['UT-21', 'UT-24'],
  dependsOn: ['propuesta'],
  requirements: [attendanceReport],
  outputs: [attendance, examResolutions],
  guide: {
    steps: [
      step('calendar', 'Estudiante', 'Asiste a la preparación; necesitas al menos 70 % de asistencia.'),
      step('grade', 'Estudiante', 'Rinde el examen complexivo.'),
      step('council', 'Consejo Directivo', 'Emite una resolución por cada examen, incluidas la segunda oportunidad y la recalificación.'),
      step('download', 'Estudiante', 'Obtén las resoluciones en Información o en redi.uta.edu.ec.'),
    ],
    notes: [],
  },
  role: 'Tutor y Consejo Directivo',
})
add({
  id: 'no-adeudar',
  summary: 'Pide el formulario en el Sistema Integrado de la UTA y descárgalo cuando esté finalizado.',
  title: 'Formulario de no adeudar',
  stage: 'aptitud',
  modalities: all,
  sourceIds: ['UT-20', 'UT-21'],
  dependsOn: [],
  requirements: [],
  outputs: [
    {
      ...noDebt,
      ...labelled(['Formulario de no adeudar', 'Firmado electrónicamente; se descarga cuando su estado es Finalizado']),
      notice: 'Vale 30 días',
    },
  ],
  guide: {
    steps: [
      step('send', 'Estudiante', 'Entra a servicios.uta.edu.ec/SistemaIntegrado con tu correo sin @uta.edu.ec.'),
      step('prepare', 'Estudiante', 'Ve a «Gestión › Formularios de No Adeudar › Gestión solicitud › Registrar solicitud» y elige Grado, Facultad y Carrera.'),
      step('review', 'Secretaría de Facultad', 'Genera la orden de pago y cada dependencia valida la solicitud.'),
      step('download', 'Estudiante', 'Sigue el avance en «Gestión solicitud › Avance». Descarga cuando esté Finalizado y las 4 columnas digan SI.'),
    ],
    notes: [
      '¿Lo pediste por error? Escribe a ddlm.montenegro@uta.edu.ec antes de que se valide.',
      '¿Sin orden de pago? Financiero: 3730260 / 3730261, 08h00–13h00 y 14h00–16h00.',
      '¿No puedes entrar? DITIC, primer piso de Ciencias Aplicadas.',
    ],
  },
  role: 'Estudiante, Secretaría de Facultad y dependencias',
})
for (const modality of all) {
  const modalityRequirements =
    modality === 'complexivo'
      ? [
          attendance,
          { ...attendanceReport, submissionName: 'Informe del docente tutor de asistencia a las tutorías' },
          { ...examResolutions, label: 'Resoluciones del examen', submissionName: 'Resolución de aprobación del examen complexivo' },
        ]
      : [
          { ...final, submissionName: 'Informe final del tutor del trabajo de titulación' },
          ...gradeReports('. Entre los dos, promedio de 7 o más; se piden en la Unidad de Titulación (titulacion_fisei@uta.edu.ec)')
            .map((report, index) => ({ ...report, submissionName: `Nota del ${index ? 'segundo' : 'primer'} calificador` })),
        ]
  add({
    id: `aptitud-legal-${modality}`,
  summary: 'Envía el Anexo 15 con tus documentos y espera el certificado de aptitud legal.',
    title: 'Certificado de aptitud legal',
    submissionEmail: {
      to: 'informacion.fisei@uta.edu.ec',
      subject: 'Solicitud del certificado de aptitud legal | {{apellidosNombres}}',
      greeting: 'De mi consideración:',
      purpose: 'Solicito se me extienda el certificado de aptitud legal para continuar con mi proceso de titulación, bajo la modalidad {{modalidadNombre}}.',
      attachmentsIntro: 'Adjunto, sin unificar y numerados en el orden establecido, en una carpeta comprimida:',
      closing: 'Por la favorable atención que se dé a la presente, agradezco y suscribo.',
    },
    stage: 'aptitud',
    modalities: [modality],
    sourceIds: ['UT-21', 'EST-03'],
    dependsOn: [
      'no-adeudar',
      modality === 'complexivo' ? 'complexivo' : `calificadores-${modality}`,
    ],
    requirements: [
      {
        ...request('solicitud-aptitud', ['Anexo 15 · Solicitud', 'Solicitud del certificado de aptitud legal, dirigida al Decano, en PDF con OCR e indicando la modalidad']),
        template: 'anexo-15',
        submissionName: 'Solicitud del certificado de aptitud legal',
      },
      {
        ...personal,
        ...labelled(['Cédula y papeleta de votación', 'Actualizadas, a color, en un solo archivo legible y en tamaño real']),
        submissionName: 'Copia de cédula y papeleta de votación',
      },
      { ...academicRecord, submissionName: 'Certificado de récord académico' },
      {
        ...enablingCertificate,
        ...labelled(['Requisitos habilitantes', 'Certificado actualizado de Coordinación de Carrera con la matrícula en noveno «En proceso», las asignaturas aprobadas y por aprobar, las fechas de inicio y fin de estudios, y la aprobación de segunda lengua, cultura física, prácticas laborales, servicio comunitario y modalidad y propuesta de titulación. Se pide con «Solicitar» en el mismo oficio que el récord académico']),
        ...enablingAndRecordRequest,
        submissionName: 'Certificación de requisitos habilitantes',
      },
      { ...noDebt, submissionName: 'Formulario único de no adeudar' },
      ...modalityRequirements,
    ],
    outputs: [legalCertificate],
    guide: {
      steps: [
        step('prepare', 'Estudiante', 'Llena el Anexo 15 dirigido al Decano y reúne sus anexos en PDF con OCR.'),
        step('send', 'Estudiante', 'Envía la solicitud a informacion.fisei@uta.edu.ec.'),
        step('review', 'Secretaría', 'Revisa los documentos y emite el certificado de aptitud legal.'),
      ],
      notes: [
        ...sendRules,
        'El certificado es distinto de la solicitud; sus anexos se presentan igual al pedir la fecha de sustentación.',
        'Si falta un requisito, el trámite no avanza y se te notifica para completarlo.',
      ],
    },
    role: 'Estudiante y Secretaría',
  })
}
add({
  id: 'biblioteca-revision',
  summary: 'Lleva tu trabajo sin firmas a Biblioteca el 10 de noviembre para la revisión inicial de formato.',
  title: 'Biblioteca: revisión del trabajo sin firmas',
  stage: 'biblioteca',
  modalities: work,
  sourceIds: ['UT-22', 'UT-23', 'BIB-01', 'BIB-02'],
  dependsOn: [],
  inPerson: true,
  requirements: [
    {
      ...thesis,
      ...labelled(['Trabajo sin firmas', 'Hojas preliminares y trabajo en un solo PDF con OCR, sin firmas']),
      modalities: ['research'],
      checklist: projectPreliminaryPages,
    },
    {
      ...doc('preliminares', ['Hojas preliminares sin firmas', 'Unificadas en un PDF, sin firmas y sin el artículo'], 'preliminares', false),
      modalities: ['article'],
    },
  ],
  outputs: [note('aval-inicial-detalle', ['Observaciones de la revisión', 'Biblioteca no entrega un documento: anota la fecha, quién revisó y lo que te pidieron corregir'])],
  guide: {
    steps: [
      step('deliver', 'Estudiante', 'Acércate en persona a Biblioteca FISEI el 10 de noviembre, de 8:30 a 12:30 o de 14:30 a 16:30, con el trabajo sin firmas.'),
      step('library', 'Biblioteca (Monica Paredes)', 'Revisa el formato y te indica qué corregir.'),
    ],
    notes: [
      'Ten listos el índice, el formato, el resumen ejecutivo, el abstract y las palabras clave.',
      'La revisión es solo ese día y en esos horarios; no se envía por correo.',
      'Si no pasas la revisión, no se emite el aval.',
      'Corrige lo que te indiquen: el aval inicial se pide cuando tengas las notas de los calificadores.',
      'El Proyecto usa la plantilla del Anexo A y la estructura del Anexo 13A.',
    ],
  },
  role: 'Estudiante y Biblioteca',
})
add({
  id: 'biblioteca-firma-estudiante',
  summary: 'Con las notas de los calificadores, firma las páginas 3 y 4 de tu trabajo y envíalo a Biblioteca para el aval inicial.',
  title: 'Biblioteca: aval inicial',
  stage: 'biblioteca',
  modalities: work,
  sourceIds: ['UT-22', 'UT-23', 'BIB-02'],
  dependsOn: ['biblioteca-revision', 'calificacion'],
  submissionEmail: {
    to: libraryEmail,
    subject: 'AVAL INICIAL',
    fileName: libraryFileName,
    purpose: 'Remito mi trabajo de titulación con las páginas de derechos de autor y de autoría firmadas, para la emisión del aval inicial de Biblioteca.',
  },
  requirements: [
    doc(
      'firma-estudiante',
      ['Trabajo firmado por el estudiante', 'El trabajo corregido, con la página 3 (derechos de autor) y la página 4 (autoría) firmadas por ti'],
      'tesis-firma-estudiante',
    ),
  ],
  outputs: [
    doc(
      'aval-inicial',
      ['Trabajo con aval inicial', 'El documento que devuelve Biblioteca. Va firmado por Biblioteca aunque la firma no se vea: sobre este archivo se recogen las demás firmas'],
      'tesis-aval-inicial',
      false,
    ),
  ],
  guide: {
    steps: [
      step('sign', 'Estudiante', 'Con las notas de los calificadores y el trabajo corregido, firma la página 3 (derechos de autor) y la página 4 (autoría).'),
      step('send', 'Estudiante', `Envía el PDF firmado a ${libraryEmail}, con el asunto «AVAL INICIAL» y el archivo nombrado con tus apellidos, nombres y número de cédula.`),
      step('library', 'Biblioteca (Monica Paredes)', 'Devuelve el trabajo con el aval inicial.'),
    ],
    notes: [
      'El documento que devuelve Biblioteca está firmado aunque la firma no se vea.',
      'Las demás firmas se recogen sobre ese documento, no sobre tu copia anterior.',
    ],
  },
  role: 'Estudiante y Biblioteca',
})
add({
  id: 'biblioteca-firmas-docentes',
  summary: 'Consigue, en orden y una por una, las firmas de tu tutor, de los dos calificadores y del Decano.',
  title: 'Biblioteca: firmas del tutor, calificadores y Decano',
  stage: 'biblioteca',
  modalities: work,
  sourceIds: ['UT-22', 'UT-23', 'BIB-02', 'EST-02'],
  dependsOn: ['biblioteca-firma-estudiante'],
  collectsSignatures: true,
  requirements: [
    check('tutor-firma', ['1. Firma del tutor', 'Firma la página de aprobación del tutor']),
    check('calificador-1-firma', ['2. Firma del primer calificador', 'Firma la página de aprobación del tribunal']),
    check('calificador-2-firma', ['3. Firma del segundo calificador', 'Firma la página de aprobación del tribunal']),
    {
      ...check('decanato-firma', ['4. Firma del Decano', `${dean} firma como Presidente del Tribunal. Pídela con el oficio, tu cédula y el trabajo ya firmado por el tutor y los calificadores`]),
      template: 'oficio-firma-decano',
      requestEmail: {
        to: deanEmail,
        subject: 'Solicitud de firma del trabajo de titulación – {{nombreCorto}}',
        paragraphs: [
          'Estimado señor Decano:\nReciba un cordial saludo.',
          [
            'Por medio del presente, remito para su atención los siguientes documentos:',
            'Oficio de solicitud: dirigido a su autoridad para el trámite respectivo.',
            'Trabajo de titulación: documento que ya dispone de las firmas del tutor y de los calificadores asignados.',
            'En tal virtud, solicito comedidamente su firma electrónica en calidad de Presidente del Tribunal en la sección Aprobación del Tribunal de Grado (página 5) de mi trabajo de titulación, con el propósito de continuar con los trámites administrativos correspondientes.',
          ].join('\n'),
          'Agradezco mucho su tiempo y gentileza. Quedo atento a su confirmación.',
        ],
        attach: 'Oficio firmado con la cédula y el trabajo con las firmas del tutor y de los calificadores, en PDF',
      },
      ...idCardAppendix,
    },
  ],
  outputs: [
    doc(
      'trabajo-firmado',
      ['Trabajo con todas las firmas', 'El trabajo con las firmas del tutor, de los dos calificadores y del Decano'],
      'tesis-decanato',
    ),
  ],
  guide: {
    steps: [
      step('sign', 'Tutor', 'Firma la página de aprobación del tutor, sobre el documento que devolvió Biblioteca.'),
      step('sign', 'Calificadores', 'Los dos firman, uno después del otro, la página de aprobación del tribunal.'),
      step('send', 'Estudiante', `Pide la firma del Decano con un oficio, tu cédula y el trabajo ya firmado, a ${deanEmail}.`),
      step('sign', 'Decano', `${dean} firma como Presidente del Tribunal.`),
    ],
    notes: [
      'El orden importa: tutor, calificadores y, al final, el Decano.',
      'Siempre sobre la última versión firmada y una firma a la vez.',
      'Cada firma electrónica debe poder verificarse.',
    ],
  },
  role: 'Tutor, calificadores y Decano',
})
add({
  id: 'biblioteca-decanato',
  summary: 'Envía a Biblioteca el trabajo con todas las firmas y recibe el aval final para el repositorio de la UTA.',
  title: 'Biblioteca: aval final',
  stage: 'biblioteca',
  modalities: work,
  sourceIds: ['UT-22', 'UT-23', 'BIB-02'],
  dependsOn: ['biblioteca-firmas-docentes'],
  submissionEmail: {
    to: libraryEmail,
    subject: 'AVAL FINAL',
    fileName: libraryFileName,
    purpose: 'Remito mi trabajo de titulación con las firmas del tutor, de los calificadores y del señor Decano, para la emisión del aval final de Biblioteca.',
  },
  requirements: [
    doc(
      'decanato-firma',
      ['Trabajo con todas las firmas', 'El trabajo con las firmas del tutor, de los dos calificadores y del Decano'],
      'tesis-decanato',
    ),
  ],
  outputs: [doc('biblioteca', ['Aval final de Biblioteca', 'La aprobación de Biblioteca: tu trabajo queda listo para subir al repositorio de la UTA'], 'biblioteca')],
  guide: {
    steps: [
      step('send', 'Estudiante', `Envía el trabajo con todas las firmas a ${libraryEmail}, con el asunto «AVAL FINAL» y el archivo nombrado con tus apellidos, nombres y número de cédula.`),
      step('library', 'Biblioteca (Monica Paredes)', 'Valida las firmas y emite el aval final.'),
    ],
    notes: [
      'Con el aval final, el trabajo queda listo para el repositorio de la UTA.',
      'La portada lleva el mes en que se presentan los papeles para la defensa.',
    ],
  },
  role: 'Estudiante y Biblioteca',
})
add({
  id: 'dia-hora',
  summary: 'Envía el Anexo 14 con tu certificado de aptitud legal y espera la fecha de sustentación.',
  title: 'Solicitud de fecha de sustentación o incorporación',
  stage: 'sustentacion',
  modalities: all,
  sourceIds: ['UT-22', 'UT-23', 'UT-24'],
  dependsOn: [
    'aptitud-legal-research',
    'aptitud-legal-article',
    'aptitud-legal-complexivo',
    'biblioteca-decanato',
  ],
  requirements: [
    ...all.map((modality) => ({
      ...request('solicitud-sustentacion', ['Anexo 14 · Solicitud', 'Solicitud de lugar, fecha y hora, dirigida al Presidente del Consejo Directivo, con la dirección del estudiante']),
      modalities: [modality],
      template: `anexo-14-${modality}`,
      submissionName: modality === 'complexivo' ? 'Solicitud de incorporación' : 'Solicitud de sustentación oral del trabajo de titulación',
    })),
    { ...legalCertificate, ...labelled(['Certificado de aptitud legal', 'Emitido por Secretaría; le siguen los documentos con que lo obtuviste']), submissionName: 'Certificado de aptitud legal' },
    ...legalAptitudeDocuments,
    {
      ...doc('bachiller', ['Título de bachiller', 'Certificado de registro descargado del sitio del Ministerio de Educación, no el acta de grado del colegio'], 'bachiller'),
      submissionName: 'Certificado de registro de título de bachiller',
    },
    {
      ...resolution,
      ...labelled(['Resoluciones de modalidad y tema', 'Resoluciones de Consejo Directivo de modalidad, tema y sus cambios; en complexivo, la de aprobación o cambio de modalidad']),
      submissionName: 'Copia de la resolución de aprobación de modalidad y tema',
    },
    {
      ...designation,
      label: 'Notificación de calificadores designados',
      modalities: work,
      submissionName: 'Copia de la resolución de designación de calificadores',
    },
    {
      ...business,
      ...labelled(['Empresa al 100 %', 'Carta de la empresa de haber concluido el trabajo al 100 %, con el tema aprobado o su modificación']),
      modalities: work,
      submissionName: 'Carta de compromiso empresarial de haber concluido el trabajo al 100 %',
    },
    {
      ...final,
      ...labelled(['Anexo 11 · Informe final', 'El informe final del tutor al 100 % que presentaste para la aptitud legal']),
      modalities: work,
      submissionName: 'Informe final del tutor del trabajo de titulación',
    },
    {
      ...doc('tesis-final', ['Trabajo final firmado', 'Avalado y firmado, en PDF con OCR'], 'tesis-decanato'),
      modalities: ['research'],
      checklist: projectPreliminaryPages,
    },
    {
      ...doc('tesis-final', ['Preliminares y artículo firmados', 'Firmados y avalados, en PDF con OCR'], 'tesis-decanato'),
      modalities: ['article'],
    },
    { ...doc('biblioteca', 'Aval final de Biblioteca', 'biblioteca'), modalities: work, submissionName: 'Aval final de Biblioteca' },
  ],
  outputs: [
    doc(
      'notificacion-defensa',
      ['Notificación de sustentación', 'Lugar, fecha y hora fijados por el Consejo Directivo'],
      'notificacion-defensa',
      false,
    ),
  ],
  guide: {
    steps: [
      step('prepare', 'Estudiante', 'Llena el Anexo 14 dirigido al Presidente del Consejo Directivo y reúne los documentos en PDF con OCR.'),
      step('send', 'Estudiante', 'Envía la solicitud a informacion.fisei@uta.edu.ec.'),
      step('council', 'Consejo Directivo', 'Fija el lugar, la fecha y la hora y te notifica.'),
    ],
    notes: [
      ...sendRules,
      'Cada PDF se nombra con apellidos, nombres y número de cédula.',
      'Los documentos de aptitud legal son los mismos que presentaste para obtenerla; solo el no adeudar se renueva si ya venció.',
      'El examen complexivo solicita incorporación y solo presenta la resolución de aprobación o cambio de modalidad.',
    ],
  },
  role: 'Estudiante y Consejo Directivo',
})
add({
  id: 'defensa',
  summary: 'Presenta tu sustentación en la fecha notificada y guarda el acta.',
  title: 'Sustentación o incorporación',
  stage: 'sustentacion',
  modalities: all,
  sourceIds: ['UT-27', 'UT-24'],
  dependsOn: ['dia-hora'],
  requirements: [],
  outputs: [doc('resultado', ['Acta de sustentación', 'O resultado de la incorporación'], 'resultado')],
  guide: {
    steps: [
      step('calendar', 'Estudiante', 'Preséntate en la fecha y hora de tu notificación.'),
      step('grade', 'Tribunal', 'Cada miembro te califica en el Anexo 16.'),
      step('deliver', 'Estudiante', 'Recibes el acta de sustentación.'),
    ],
    notes: [
      'La fecha límite del calendario no es una cita individual.',
    ],
    rubric: {
      title: 'Rúbrica del Anexo 16',
      criteria: [
        { label: 'Sustentación del trabajo', points: 7 },
        { label: 'Recursos visuales y tecnológicos', points: 1.5 },
        { label: 'Expresión oral, postura y tiempo', points: 1.5 },
      ],
    },
  },
  role: 'Tribunal e institución',
})
add({
  id: 'titulo',
  summary: 'Espera la convocatoria por correo y retira tu título.',
  title: 'Retirar título',
  stage: 'titulo',
  modalities: all,
  sourceIds: ['UT-22', 'UT-23', 'UT-24'],
  dependsOn: ['defensa'],
  requirements: [],
  outputs: [
    check('convocatoria', ['Convocatoria recibida', 'Convocatoria institucional a la entrega del título']),
    check('retiro', 'Título retirado'),
  ],
  guide: {
    steps: [
      step('send', 'Secretaría', 'Te convoca por correo institucional con el lugar y la fecha.'),
      step('deliver', 'Estudiante', 'Retiras tu título.'),
    ],
    notes: [
      'El plazo aproximado de un mes y medio es orientativo, no oficial.',
    ],
  },
})
const exceptional = (
  definition: Pick<WorkflowDefinition, 'id' | 'title' | 'sourceIds' | 'modalities' | 'requirements' | 'summary' | 'guide'> &
    Partial<Pick<WorkflowDefinition, 'outputs' | 'role'>>,
) =>
  add({
    stage: 'otros',
    dependsOn: [],
    outputs: [doc('resolucion-tramite', 'Resolución del trámite', 'resolucion-tramite')],
    optional: true,
    ...definition,
  })
exceptional({
  id: 'cambio-modalidad',
  summary: 'Envía el Anexo 4 con tus adjuntos para cambiar de modalidad.',
  title: 'Cambio de modalidad',
  sourceIds: ['UT-09'],
  modalities: all,
  requirements: [
    request('solicitud-cambio-modalidad', ['Anexo 4 · Solicitud de cambio', 'Dirigida al Presidente de la Unidad de Titulación; firma también el tutor sugerido si el cambio es a trabajo de titulación']),
    { ...personal, ...labelled(['Cédula', 'Copia legible']) },
    approvalResolution,
    enablingCertificate,
  ],
  guide: {
    steps: [
      step('prepare', 'Estudiante', 'Llena el Anexo 4; si cambias a trabajo de titulación, indica la modalidad, el tema preliminar y el tutor sugerido, que también firma.'),
      step('send', 'Estudiante', 'Envíalo con sus adjuntos a informacion.fisei@uta.edu.ec.'),
      step('council', 'Consejo Directivo', 'Resuelve el cambio.'),
    ],
    notes: [
      'Se presenta una sola vez, al finalizar el período, o como excepción hasta 20 días término después del inicio de clases.',
    ],
  },
})
exceptional({
  id: 'notificacion-tutor',
  summary: 'Notifica con el Anexo 8 que tu tutor no atendió tres tutorías.',
  title: 'Notificación de inasistencia del tutor',
  sourceIds: ['UT-13'],
  modalities: work,
  requirements: [
    request('solicitud-notificacion-tutor', ['Anexo 8 · Notificación', 'Notificación del estudiante sobre las tutorías no atendidas por el tutor']),
    { ...personal, ...labelled(['Cédula', 'Copia legible']) },
    approvalResolution,
  ],
  outputs: [],
  guide: {
    steps: [
      step('prepare', 'Estudiante', 'Llena el Anexo 8 cuando tu tutor no atienda tres tutorías.'),
      step('send', 'Estudiante', 'Envíalo a informacion.fisei@uta.edu.ec.'),
    ],
    notes: [
      'Tres notificaciones justifican pedir el cambio de tutor.',
      'Las notificaciones por inasistencia del estudiante (Anexos 6 y 7) las presenta el tutor.',
    ],
  },
})
exceptional({
  id: 'cambio-tutor',
  summary: 'Envía el Anexo 9 para pedir un nuevo tutor.',
  title: 'Cambio de tutor',
  sourceIds: ['UT-14'],
  modalities: work,
  requirements: [
    request('solicitud-cambio-tutor', ['Anexo 9 · Solicitud de cambio de tutor', 'Con su causa, dirigida al Presidente de la Unidad de Titulación']),
    { ...personal, ...labelled(['Cédula', 'Copia legible']) },
    approvalResolution,
  ],
  outputs: [doc('resolucion-tramite', ['Resolución del nuevo tutor', 'Resolución de Consejo Directivo que designa al nuevo tutor'], 'resolucion-tramite')],
  guide: {
    steps: [
      step('prepare', 'Estudiante', 'Llena el Anexo 9 con la causa del cambio.'),
      step('send', 'Estudiante', 'Envíalo a informacion.fisei@uta.edu.ec.'),
      step('council', 'Consejo Directivo', 'Designa al nuevo tutor en un máximo de 10 días término.'),
    ],
    notes: [
      'Procede tras tres notificaciones de inasistencia del tutor o por una causa justificada.',
    ],
  },
})
exceptional({
  id: 'recalificacion-research',
  summary: 'Corrige tu trabajo tras la reunión y envíalo para una nueva calificación.',
  title: 'Recalificación del Proyecto corregido',
  sourceIds: ['UT-19'],
  modalities: ['research'],
  requirements: [
    request('solicitud-recalificacion', ['Solicitud de recalificación', 'Dirigida al Presidente del Consejo Directivo']),
    personal,
    doc('acta-recalificacion', ['Acta de reunión', 'Firmada por el Presidente de la Unidad de Titulación, el tutor, los calificadores y el estudiante'], 'acta-recalificacion'),
    doc('similitud', ['Informe de similitud', 'Turnitin actualizado desde la cuenta del tutor, máximo 10 %'], 'similitud', false),
    { ...thesis, ...labelled(['Trabajo corregido', 'PDF con texto seleccionable (OCR)']), category: 'tesis-corregido' },
  ],
  outputs: [...gradeReports(), ...grades],
  guide: {
    steps: [
      step('calendar', 'Unidad de Titulación', 'Su Presidente convoca a la reunión de trabajo dentro de 5 días término.'),
      step('send', 'Estudiante', 'Presenta el trabajo corregido dentro de 8 días término después de la reunión.'),
      step('grade', 'Calificadores', 'Recalifican dentro de 5 días término.'),
    ],
    notes: [
      'Procede con un promedio inferior a 7.',
      'Si no presentas a tiempo, se entiende que reprobaste.',
    ],
  },
  role: 'Estudiante, Unidad de Titulación y calificadores',
})
exceptional({
  id: 'recalificacion-complexivo',
  summary: 'Envía el Anexo 21 con el motivo de la recalificación.',
  title: 'Recalificación del examen complexivo',
  sourceIds: ['UT-06'],
  modalities: ['complexivo'],
  requirements: [
    request('solicitud-recalificacion', ['Anexo 21 · Solicitud de recalificación', 'Con su motivo, dirigida al Presidente de la Unidad de Titulación']),
  ],
  guide: {
    steps: [
      step('prepare', 'Estudiante', 'Llena el Anexo 21 con el motivo de la recalificación.'),
      step('send', 'Estudiante', 'Envíalo al Presidente de la Unidad de Titulación.'),
    ],
    notes: [
      'No lleva adjuntos.',
    ],
  },
})
export const workflowDefinitions = definitions
