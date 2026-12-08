import { describe, expect, it } from 'vitest'
import { catalog } from '../../src/catalog'
import { submissionEntries } from '../../src/domain/submission-entries'
import { emptyWorkspace, newProfile, type DocumentVersion, type Workspace } from '../../src/domain/types'

const graders = catalog.workflowDefinitions.find((definition) => definition.id === 'calificadores-research')!

function file(id: string, category: string, originalName = `${id}.pdf`, month?: string) {
  return {
    document: { id: `doc-${id}`, name: id, category, createdAt: '' },
    version: {
      id, documentId: `doc-${id}`, blobId: `blob-${id}`, originalName, mime: 'application/pdf',
      size: 1, sha256: '', createdAt: '2026-10-01T00:00:00Z',
      signatureStatus: 'unsigned', textualPdfStatus: 'unknown',
      reportAnalysis: month ? { recognized: true, month } : undefined,
    } satisfies DocumentVersion,
  }
}

function workspaceWith(files: ReturnType<typeof file>[]): Workspace {
  return {
    ...emptyWorkspace(),
    profile: { ...newProfile(), modalidad: 'research' },
    documents: files.map((entry) => entry.document),
    versions: files.map((entry) => entry.version),
  }
}

const monthlies = ['2026-07', '2026-03', '2026-05', '2026-04', '2026-06'].map((month) =>
  file(`m-${month}`, 'mensual', `scan ${month}.pdf`, month))
const required = [
  file('thesis', 'tesis', 'Tesis final v3.pdf'),
  file('request', 'solicitud-calificadores', 'anexo10.pdf'),
  file('id', 'personal', 'CEDULA.PDF'),
  file('company', 'empresa'),
  file('final', 'final'),
  ...monthlies,
  file('endorsement', 'aval-informes'),
  file('similarity', 'similitud'),
  file('resolution', 'resolucion'),
  file('enrollment', 'matricula'),
]

describe('paquete numerado', () => {
  it('nombra la designación de calificadores del Proyecto en el orden establecido', () => {
    const workspace = workspaceWith(required)
    const names = submissionEntries(graders, workspace, required.map((entry) => entry.version.id))
      .map((entry) => entry.name)
    expect(names).toEqual([
      '1. Solicitud calificación del informe final.pdf',
      '2. Copia de cédula y papeleta de votación.PDF',
      '3. Informe de cumplimiento del 100% coordinador empresarial.pdf',
      '4. Informe de cumplimiento del 100 % docente tutor.pdf',
      '5. Informe mensual 1.pdf',
      '6. Informe mensual 2.pdf',
      '7. Informe mensual 3.pdf',
      '8. Informe mensual 4.pdf',
      '9. Informe mensual 5.pdf',
      '10. Aval de informes mensuales e informe final.pdf',
      '11. Informe de un sistema de similitud autorizado por la universidad.pdf',
      '12. Copia de la resolución de aprobación de modalidad y tema.pdf',
      '13. Certificado de folio y matrícula.pdf',
      '14. Trabajo de titulación.pdf',
    ])
  })
  it('ordena los informes mensuales por mes', () => {
    const workspace = workspaceWith(monthlies)
    const entries = submissionEntries(graders, workspace, monthlies.map((entry) => entry.version.id))
    expect(entries.map((entry) => entry.versionId)).toEqual(
      ['m-2026-03', 'm-2026-04', 'm-2026-05', 'm-2026-06', 'm-2026-07'],
    )
  })
  it('numera sin huecos cuando no hay informe empresarial', () => {
    const files = required.filter((entry) => entry.document.category !== 'empresa')
    const names = submissionEntries(graders, workspaceWith(files), files.map((entry) => entry.version.id))
      .map((entry) => entry.name)
    expect(names[2]).toBe('3. Informe de cumplimiento del 100 % docente tutor.pdf')
    expect(names).toHaveLength(13)
  })
  it('conserva el nombre original cuando el requisito no declara uno estándar', () => {
    const files = [file('extra', 'otra', 'mi archivo.pdf'), file('thesis', 'tesis')]
    const definition = { ...graders, requirements: [{ id: 'tesis', label: 'Tesis', category: 'tesis' }] }
    const names = submissionEntries(definition, workspaceWith(files), ['extra', 'thesis'])
      .map((entry) => entry.name)
    expect(names).toEqual(['1. thesis.pdf', '2. mi archivo.pdf'])
  })
  it('nombra el certificado de aptitud legal en el orden del Anexo 15', () => {
    const aptitude = catalog.workflowDefinitions.find((definition) => definition.id === 'aptitud-legal-research')!
    const files = [
      file('grade-2', 'notas-2'),
      file('final', 'final', 'Informe final del tutor.pdf'),
      file('record', 'record', 'Récord académico.pdf'),
      file('id', 'personal', '2. Copia de Cédula.pdf'),
      file('request', 'solicitud-aptitud'),
      file('enabling', 'habilitantes'),
      file('no-debt', 'no-adeudar'),
      file('grade-1', 'notas'),
    ]
    const names = submissionEntries(aptitude, workspaceWith(files), files.map((entry) => entry.version.id))
      .map((entry) => entry.name)
    expect(names).toEqual([
      '1. Solicitud del certificado de aptitud legal.pdf',
      '2. Copia de cédula y papeleta de votación.pdf',
      '3. Certificado de récord académico.pdf',
      '4. Certificación de requisitos habilitantes.pdf',
      '5. Formulario único de no adeudar.pdf',
      '6. Informe final del tutor del trabajo de titulación.pdf',
      '7. Nota del primer calificador.pdf',
      '8. Nota del segundo calificador.pdf',
    ])
  })
  it('nombra el complexivo con el informe de asistencia y las resoluciones del examen', () => {
    const aptitude = catalog.workflowDefinitions.find((definition) => definition.id === 'aptitud-legal-complexivo')!
    const files = [file('attendance', 'asistencia'), file('exam-1', 'resolucion-examen'), file('exam-2', 'resolucion-examen')]
    const names = submissionEntries(aptitude, workspaceWith(files), files.map((entry) => entry.version.id))
      .map((entry) => entry.name)
    expect(names).toEqual([
      '1. Informe del docente tutor de asistencia a las tutorías.pdf',
      '2. Resolución de aprobación del examen complexivo 1.pdf',
      '3. Resolución de aprobación del examen complexivo 2.pdf',
    ])
  })
  it('no repite la numeración de un archivo que ya viene numerado', () => {
    const files = [file('extra', 'otra', '2. Copia de Cédula.pdf')]
    const names = submissionEntries(graders, workspaceWith(files), ['extra']).map((entry) => entry.name)
    expect(names).toEqual(['1. Copia de Cédula.pdf'])
  })
})

describe('envío comprimido', () => {
  it('envía la aptitud legal en ZIP y los avales de Biblioteca como un PDF', async () => {
    const { sendsZip } = await import('../../src/domain/workflow')
    const byId = (id: string) => catalog.workflowDefinitions.find((definition) => definition.id === id)!
    expect(sendsZip(byId('aptitud-legal-research'))).toBe(true)
    expect(sendsZip(byId('biblioteca-firma-estudiante'))).toBe(false)
  })
})

describe('paquete de la solicitud de fecha de sustentación', () => {
  it('numera los documentos de aptitud legal después del certificado, en el orden del Anexo 14', () => {
    const files = [
      file('thesis', 'tesis-decanato', 'Mazabanda Lenin 1800000000.pdf'),
      file('library', 'biblioteca', 'Aval final.pdf'),
      file('tutor', 'final'),
      file('company', 'empresa', 'Informe empresa.pdf'),
      file('designation', 'resolucion-designacion', 'Designacion.pdf'),
      file('resolution', 'resolucion', 'Resolucion.pdf'),
      file('school', 'bachiller', 'Bachiller.pdf'),
      file('grade-2', 'notas-2'),
      file('grade-1', 'notas'),
      file('debt', 'no-adeudar'),
      file('enabling', 'habilitantes'),
      file('record', 'record'),
      file('id', 'personal'),
      file('certificate', 'aptitud-legal', 'Aptitud legal.pdf'),
      file('request', 'solicitud-sustentacion', 'Anexo 14.pdf'),
    ]
    const workspace = workspaceWith(files)
    const dayHour = catalog.workflowDefinitions.find((definition) => definition.id === 'dia-hora')!
    const names = submissionEntries(dayHour, workspace, files.map((entry) => entry.version.id))
      .map((entry) => entry.name)
    expect(names).toEqual([
      '1. Solicitud de sustentación oral del trabajo de titulación.pdf',
      '2. Certificado de aptitud legal.pdf',
      '3. Copia de cédula y papeleta de votación.pdf',
      '4. Certificado de récord académico.pdf',
      '5. Certificación de requisitos habilitantes.pdf',
      '6. Formulario único de no adeudar.pdf',
      '7. Nota del primer calificador.pdf',
      '8. Nota del segundo calificador.pdf',
      '9. Certificado de registro de título de bachiller.pdf',
      '10. Copia de la resolución de aprobación de modalidad y tema.pdf',
      '11. Copia de la resolución de designación de calificadores.pdf',
      '12. Carta de compromiso empresarial de haber concluido el trabajo al 100 %.pdf',
      '13. Informe final del tutor del trabajo de titulación.pdf',
      '14. Mazabanda Lenin 1800000000.pdf',
      '15. Aval final de Biblioteca.pdf',
    ])
  })
})
