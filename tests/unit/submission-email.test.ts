import { describe, expect, it } from 'vitest'
import { catalog } from '../../src/catalog'
import { buildSubmissionEmail } from '../../src/domain/submission-email'
import {
  emptyWorkspace,
  newProfile,
  type TaskRecord,
  type WorkflowDefinition,
} from '../../src/domain/types'

const definition: WorkflowDefinition = {
  id: 'propuesta',
  title: 'Presentar propuesta',
  stage: 'propuesta',
  modalities: ['research'],
  sourceIds: [],
  dependsOn: [],
  requirements: [],
  outputs: [],
  summary: '',
  guide: { steps: [], notes: [] },
  role: 'Estudiante',
}
const task: TaskRecord = {
  id: 't',
  definitionId: 'propuesta',
  status: 'preparing',
  requirementChecks: {},
  evidenceVersionIds: [],
  outputVersionIds: [],
  note: '',
  history: [],
}
describe('correo preparado', () => {
  it('reutiliza datos sin destinatario ni afirmar envío', () => {
    const workspace = {
      ...emptyWorkspace(),
      profile: {
        ...newProfile(),
        nombres: 'María Muñoz',
        carrera: 'Software',
        tema: 'Tema aprobado',
      },
    }
    const email = buildSubmissionEmail(definition, task, workspace)
    expect(email.subject).toBe('Presentar propuesta | María Muñoz')
    expect(email.body).toContain('Tema aprobado')
    expect(email.fullText).not.toContain('Para:')
    expect(email.body).toContain('[Agregar los documentos antes de enviar]')
  })
  it('usa el destinatario, el asunto y el propósito propios del trámite', () => {
    const workspace = { ...emptyWorkspace(), profile: { ...newProfile(), nombres: 'María Muñoz' } }
    const email = buildSubmissionEmail(
      {
        ...definition,
        submissionEmail: {
          to: 'md.paredes@uta.edu.ec',
          subject: 'Aval Final - Trabajo de Titulación {{nombres}}',
          purpose: 'Remito mi trabajo para el aval final.',
        },
      },
      task,
      workspace,
    )
    expect(email.to).toBe('md.paredes@uta.edu.ec')
    expect(email.subject).toBe('Aval Final - Trabajo de Titulación María Muñoz')
    expect(email.body).toContain('Remito mi trabajo para el aval final.')
  })
  it('nombra el archivo con apellidos, nombres y cédula', () => {
    const workspace = {
      ...emptyWorkspace(),
      profile: { ...newProfile(), nombres: 'Lenin Giovanni Mazabanda Pullutaxi', cedula: '1800000001' },
      documents: [{ id: 'thesis', name: 'Trabajo', category: 'tesis', createdAt: '' }],
      versions: [{
        id: 'v1', documentId: 'thesis', blobId: 'b1', originalName: 'tesis.pdf',
        mime: 'application/pdf', size: 10, sha256: '', createdAt: '2026-10-23T10:00:00Z',
        signatureStatus: 'unsigned' as const, textualPdfStatus: 'unknown' as const,
      }],
    }
    const email = buildSubmissionEmail(
      {
        ...definition,
        requirements: [{ id: 'thesis', label: 'Trabajo', category: 'tesis', signed: false }],
        submissionEmail: {
          to: 'md.paredes@uta.edu.ec',
          subject: 'AVAL FINAL',
          purpose: 'Remito mi trabajo.',
          fileName: '{{apellidosNombres}} {{cedula}}',
        },
      },
      { ...task, evidenceVersionIds: ['v1'] },
      workspace,
    )
    expect(email.subject).toBe('AVAL FINAL')
    expect(email.fileName).toBe('Mazabanda Pullutaxi Lenin Giovanni 1800000001')
    expect(email.body).toContain('Documentos adjuntos:\nMazabanda Pullutaxi Lenin Giovanni 1800000001.pdf')
  })
  it('pide los datos que faltan para nombrar el archivo', () => {
    const email = buildSubmissionEmail(
      { ...definition, submissionEmail: { to: 'x@uta.edu.ec', subject: 'AVAL INICIAL', purpose: '', fileName: '{{apellidosNombres}} {{cedula}}' } },
      task,
      { ...emptyWorkspace(), profile: newProfile() },
    )
    expect(email.fileName).toBe('[Tus apellidos y nombres] [Tu número de cédula]')
  })
  it('los informes solicitan revisión al tutor', () => {
    const workspace = { ...emptyWorkspace(), profile: { ...newProfile(), tutor: 'José Núñez' } }
    const email = buildSubmissionEmail(
      { ...definition, id: 'desarrollo' },
      task,
      workspace,
    )
    expect(email.body).toContain('Estimado/a José Núñez:')
    expect(email.body).toContain('revisión y firma')
  })
  it('incluye la identificación compartida sin volver a seleccionarla', () => {
    const workspace = {
      ...emptyWorkspace(),
      profile: newProfile(),
      documents: [{ id: 'identity', name: 'Identificación', category: 'personal', createdAt: '' }],
      versions: [{
        id: 'v1', documentId: 'identity', blobId: 'b1', originalName: 'cedula.pdf',
        mime: 'application/pdf', size: 10, sha256: '', createdAt: '2026-10-23T10:00:00Z',
        signatureStatus: 'unsigned' as const, textualPdfStatus: 'unknown' as const,
      }],
    }
    const email = buildSubmissionEmail(
      { ...definition, requirements: [
        { id: 'identity', label: 'Identificación actualizada', category: 'personal', signed: false },
      ] },
      task,
      workspace,
    )
    expect(email.attachmentCount).toBe(1)
    expect(email.body).toContain('cedula.pdf')
  })
  it('redacta la solicitud de aptitud legal como el Anexo 15 con la lista fija de adjuntos', async () => {
    const { catalog } = await import('../../src/catalog')
    const aptitude = catalog.workflowDefinitions.find((item) => item.id === 'aptitud-legal-research')!
    const workspace = {
      ...emptyWorkspace(),
      profile: {
        ...newProfile(),
        nombres: 'Lenin Giovanni Mazabanda Pullutaxi',
        cedula: '1850994623',
        email: 'lmazabanda4623@uta.edu.ec',
        carrera: 'Software',
        modalidad: 'research' as const,
      },
      documents: [{ id: 'record', name: 'Récord', category: 'record', createdAt: '' }],
      versions: [{
        id: 'v1', documentId: 'record', blobId: 'b1', originalName: 'Récord académico.pdf',
        mime: 'application/pdf', size: 10, sha256: '', createdAt: '2026-10-23T10:00:00Z',
        signatureStatus: 'unsigned' as const, textualPdfStatus: 'unknown' as const,
      }],
    }
    const email = buildSubmissionEmail(aptitude, { ...task, definitionId: aptitude.id, id: aptitude.id, evidenceVersionIds: ['v1'] }, workspace)
    expect(email.to).toBe('informacion.fisei@uta.edu.ec')
    expect(email.body).toMatch(/^De mi consideración:\n\nSolicito se me extienda el certificado de aptitud legal para continuar con mi proceso de titulación, bajo la modalidad Proyecto de Investigación\.\n\nAdjunto/)
    expect(email.body).toContain('bajo la modalidad Proyecto de Investigación.')
    expect(email.body).not.toContain('Carrera: Software')
    expect(email.body).toContain([
      'en una carpeta comprimida:',
      '1. Solicitud del certificado de aptitud legal',
      '2. Copia de cédula y papeleta de votación',
      '3. Certificado de récord académico',
      '4. Certificación de requisitos habilitantes',
      '5. Formulario único de no adeudar',
      '6. Informe final del tutor del trabajo de titulación',
      '7. Nota del primer calificador',
      '8. Nota del segundo calificador',
    ].join('\n'))
    expect(email.body).not.toContain('Falta')
    expect(email.body).toContain('agradezco y suscribo.\n\nAtentamente,\nLenin Giovanni Mazabanda Pullutaxi\nC.I. 1850994623')
  })
  it('lista en la solicitud de fecha de sustentación los quince documentos del paquete, en orden', () => {
    const dayHour = catalog.workflowDefinitions.find((item) => item.id === 'dia-hora')!
    const workspace = { ...emptyWorkspace(), profile: { ...newProfile(), modalidad: 'research' as const } }
    const email = buildSubmissionEmail(dayHour, { ...task, definitionId: dayHour.id, id: dayHour.id }, workspace)
    expect(email.body).toContain([
      'Documentos adjuntos:',
      '1. Solicitud de sustentación oral del trabajo de titulación',
      '2. Certificado de aptitud legal',
      '3. Copia de cédula y papeleta de votación',
      '4. Certificado de récord académico',
      '5. Certificación de requisitos habilitantes',
      '6. Formulario único de no adeudar',
      '7. Nota del primer calificador',
      '8. Nota del segundo calificador',
      '9. Certificado de registro de título de bachiller',
      '10. Copia de la resolución de aprobación de modalidad y tema',
      '11. Copia de la resolución de designación de calificadores',
      '12. Carta de compromiso empresarial de haber concluido el trabajo al 100 %',
      '13. Informe final del tutor del trabajo de titulación',
      '14. Trabajo final firmado',
      '15. Aval final de Biblioteca',
      '',
    ].join('\n'))
    const complexivo = { ...workspace, profile: { ...workspace.profile, modalidad: 'complexivo' as const } }
    const incorporation = buildSubmissionEmail(dayHour, { ...task, definitionId: dayHour.id, id: dayHour.id }, complexivo).body
    expect(incorporation).toContain('1. Solicitud de incorporación\n2. Certificado de aptitud legal')
    expect(incorporation).toContain('7. Informe del docente tutor de asistencia a las tutorías\n8. Resolución de aprobación del examen complexivo\n9. Certificado de registro de título de bachiller\n10. Copia de la resolución de aprobación de modalidad y tema\n\n')
  })
})
