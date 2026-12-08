import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { catalog, sources } from '../../src/catalog'
import { workflowDefinitions } from '../../src/catalog/workflows'
import { emptyWorkspace, newProfile } from '../../src/domain/types'
import { taskInputs } from '../../src/domain/workflow'

describe('institutional catalog', () => {
  it('places every template in a stage with its issuer and every editable one with its signers', () => {
    for (const template of catalog.templates) {
      expect(template.stage, template.id).toBeTruthy()
      expect(template.issuer, template.id).toBeTruthy()
      if (template.kind === 'editable') expect(template.signers, template.id).toBeTruthy()
    }
  })
  it('has 18 distinct editable variants and resolvable source extracts', () => {
    expect(catalog.templates.filter((template) => template.kind === 'editable')).toHaveLength(19)
    for (const list of [
      catalog.templates,
      catalog.workflowDefinitions,
      catalog.calendarEvents,
      sources,
    ])
      expect(new Set(list.map((item) => item.id)).size).toBe(list.length)
    for (const item of [
      ...catalog.templates,
      ...catalog.workflowDefinitions,
      ...catalog.calendarEvents,
    ]) {
      for (const id of item.sourceIds) expect(sources.some((source) => source.id === id)).toBe(true)
    }
    for (const source of sources) expect(existsSync(`public${source.excerptUrl}`)).toBe(true)
    for (const task of catalog.workflowDefinitions)
      for (const dependency of task.dependsOn)
        expect(catalog.workflowDefinitions.some((item) => item.id === dependency)).toBe(true)
  })
  it('keeps actual source text and separates responsible roles', () => {
    for (const template of catalog.templates.filter((template) => template.kind === 'editable'))
      expect(template.fixedText.length).toBeGreaterThan(400)
    expect(catalog.templates.find((template) => template.id === 'anexo-5')?.page).toMatchObject({
      width: 612,
      height: 792,
      marginX: 85.05,
      marginY: 70.85,
    })
    expect(catalog.templates.find((template) => template.id === 'anexo-15')?.name).toContain(
      'Solicitud',
    )
    expect(catalog.templates.find((template) => template.id === 'anexo-13b')?.kind).toBe('missing')
    expect(catalog.templates.find((template) => template.id === 'anexo-12')?.kind).toBe('reference')
    expect(catalog.conflicts).toHaveLength(8)
  })
  it('asks for the in-person library review on November 10 with Monica Paredes', () => {
    const review = catalog.workflowDefinitions.find((item) => item.id === 'biblioteca-revision')!
    const guide = JSON.stringify(review.guide)
    expect(review.sourceIds).toContain('BIB-01')
    for (const text of ['10 de noviembre', '8:30 a 12:30', '14:30 a 16:30', 'Monica Paredes', 'abstract', 'palabras clave', 'no se emite el aval'])
      expect(guide).toContain(text)
    expect(guide).not.toContain('edissonhtoaza@uta.edu.ec')
  })
  it('merges reception-only workflows into the request that produces their result', () => {
    const byId = (id: string) => catalog.workflowDefinitions.find((item) => item.id === id)
    for (const id of ['aprobacion', 'notas', 'biblioteca-aval-inicial', 'biblioteca-aval-final'])
      expect(byId(id)).toBeUndefined()
    const outputs = (id: string) => byId(id)!.outputs.map((output) => output.category ?? output.id)
    expect(outputs('propuesta')).toEqual(['resolucion', 'respuesta'])
    expect(outputs('calificadores-research')).toEqual([
      'resolucion-designacion', 'notas', 'notas-2', 'grade-1', 'grade-2', 'respuesta',
    ])
    expect(outputs('biblioteca-revision')).toEqual(['aval-inicial-detalle'])
    expect(outputs('biblioteca-decanato')).toEqual(['biblioteca', 'respuesta'])
    expect(outputs('cambio-tutor')).toEqual(['resolucion-tramite', 'respuesta'])
    expect(byId('desarrollo')!.dependsOn).toEqual(['propuesta'])
    expect(byId('complexivo')!.dependsOn).toEqual(['propuesta'])
    expect(byId('aptitud-legal-article')!.dependsOn).toContain('calificadores-article')
    expect(byId('biblioteca-firma-estudiante')!.dependsOn).toEqual(['biblioteca-revision', 'calificacion'])
    expect(byId('dia-hora')!.dependsOn).toContain('biblioteca-decanato')
    expect(byId('dia-hora')!.requirements.map((item) => item.category)).toEqual(
      expect.arrayContaining(['resolucion', 'resolucion-designacion']),
    )
    for (const definition of catalog.workflowDefinitions) {
      const responses = definition.outputs.filter((output) => output.category === 'respuesta')
      expect(responses).toEqual(
        definition.inPerson || definition.collectsSignatures || definition.informational
          ? []
          : [expect.objectContaining({ optional: true, signed: false })],
      )
    }
  })
  it('describes each workflow by its facts, without instructions for using the app', () => {
    for (const definition of catalog.workflowDefinitions)
      expect([...definition.guide.steps.map((item) => item.text), ...definition.guide.notes].join(' ').replace(/«[^»]*»/g, '')).not.toMatch(
        /aplicaci[oó]n|\bapp\b|marcar|registrar|subir|arrastr|adjunta|selecciona/i,
      )
  })
  it('keeps a one-sentence summary and short requirement labels with their detail apart', () => {
    for (const definition of catalog.workflowDefinitions) {
      expect(definition.summary.length).toBeLessThanOrEqual(120)
      expect(definition.summary.split(/\.\s/)).toHaveLength(1)
      for (const requirement of [...definition.requirements, ...definition.outputs])
        expect(requirement.label.length, requirement.label).toBeLessThanOrEqual(40)
    }
  })
  it('offers the Anexo 10 format and the grader rules of the source', () => {
    const research = catalog.workflowDefinitions.find((item) => item.id === 'calificadores-research')!
    const article = catalog.workflowDefinitions.find((item) => item.id === 'calificadores-article')!
    expect(research.requirements[0].template).toBe('anexo-10-research')
    expect(article.requirements[0].template).toBe('anexo-10-article')
    const detail = (id: string) => research.requirements.find((item) => item.id === id)!.detail
    expect(detail('personal')).toContain('Actualizadas')
    expect(detail('matricula')).toContain('Coordinador de Carrera')
    const guide = [...research.guide!.steps.map((step) => step.text), ...research.guide!.notes].join(' ')
    for (const rule of ['suplentes', 'calendario académico', 'Art. 142', '5 días término', 'titulacion_fisei@uta.edu.ec'])
      expect(guide).toContain(rule)
  })
  it('asks on the day and hour request for the documents behind the legal aptitude certificate, in order', () => {
    const dayHour = catalog.workflowDefinitions.find((item) => item.id === 'dia-hora')!
    const inputs = (modalidad: 'research' | 'article' | 'complexivo') =>
      taskInputs(dayHour, { ...emptyWorkspace(), profile: { ...newProfile(), modalidad } })
    expect(inputs('research').map((item) => item.category)).toEqual([
      'solicitud-sustentacion', 'aptitud-legal', 'personal', 'record', 'habilitantes', 'no-adeudar',
      'notas', 'notas-2', 'bachiller', 'resolucion', 'resolucion-designacion', 'empresa', 'final',
      'tesis-decanato', 'biblioteca',
    ])
    expect(inputs('article').map((item) => item.category)).toEqual(inputs('research').map((item) => item.category))
    expect(inputs('complexivo').map((item) => item.category)).toEqual([
      'solicitud-sustentacion', 'aptitud-legal', 'personal', 'record', 'habilitantes', 'no-adeudar',
      'asistencia', 'resolucion-examen', 'bachiller', 'resolucion',
    ])
    const legal = catalog.workflowDefinitions.find((item) => item.id === 'aptitud-legal-research')!
    const named = (definition: typeof dayHour) =>
      Object.fromEntries(definition.requirements.map((item) => [item.category, item.submissionName]))
    for (const category of ['personal', 'record', 'habilitantes', 'no-adeudar', 'notas', 'notas-2', 'final'])
      expect(named(dayHour)[category]).toBe(named(legal)[category])
    const reused = dayHour.requirements.filter((item) => ['record', 'habilitantes'].includes(item.category ?? ''))
    expect(reused.map((item) => [item.template, item.requestEmail])).toEqual([[undefined, undefined], [undefined, undefined]])
  })
  it('offers the Anexo 14 format of each modality', () => {
    const request = catalog.workflowDefinitions
      .find((item) => item.id === 'dia-hora')!
      .requirements.filter((item) => item.id === 'solicitud-sustentacion')
    expect(request.map((item) => [item.modalities, item.template])).toEqual([
      [['research'], 'anexo-14-research'],
      [['article'], 'anexo-14-article'],
      [['complexivo'], 'anexo-14-complexivo'],
    ])
  })
  it('asks for the enabling requirements certificate with its request letter and email', () => {
    const enabling = catalog.workflowDefinitions
      .filter((definition) => !definition.id.startsWith('aptitud-legal') && definition.id !== 'dia-hora')
      .flatMap((definition) => definition.requirements.filter((requirement) => requirement.category === 'habilitantes'))
    expect(enabling.length).toBeGreaterThanOrEqual(2)
    for (const requirement of enabling) {
      expect(requirement.template).toBe('solicitud-habilitantes')
      expect(requirement.requestEmail?.subject).toBe('Solicitud de certificado de requisitos habilitantes – {{nombreCorto}}')
      expect(requirement.letterAppendices).toEqual([{ label: 'cédula', category: 'personal' }])
      expect(requirement.requestEmail?.attach).toBe('Solicitud firmada en PDF')
      expect(requirement.requestEmail?.paragraphs).not.toContain('Adjunto la copia de mi cédula de ciudadanía.')
    }
  })
  it('follows the Anexo 15 attachments for the legal aptitude certificate', () => {
    const aptitude = catalog.workflowDefinitions.find((item) => item.id === 'aptitud-legal-research')!
    const requirement = (id: string) => aptitude.requirements.find((item) => item.id === id)!
    expect(requirement('solicitud-aptitud').template).toBe('anexo-15')
    expect(requirement('personal').detail).toContain('a color')
    expect(requirement('record').detail).toContain('Coordinador de Carrera')
    expect(requirement('record')).toMatchObject({
      template: 'solicitud-habilitantes-record',
      requestEmail: {
        to: 'informacion.fisei@uta.edu.ec',
        subject: 'Solicitud de requisitos habilitantes y récord académico – {{nombreCorto}}',
        attach: 'Solicitud firmada en PDF',
      },
      letterAppendices: [{ label: 'cédula', category: 'personal' }],
    })
    expect(requirement('record').requestEmail!.paragraphs.join('\n')).toContain('proceso de titulación')
    expect(requirement('habilitantes')).toMatchObject({
      template: 'solicitud-habilitantes-record',
      requestEmail: requirement('record').requestEmail,
      letterAppendices: [{ label: 'cédula', category: 'personal' }],
    })
    expect(aptitude.sourceIds).toContain('EST-03')
    expect(requirement('habilitantes').detail).toContain('segunda lengua')
    expect(requirement('habilitantes').requestEmail?.to).toBe('informacion.fisei@uta.edu.ec')
    expect(requirement('notas').detail).toContain('promedio de 7')
    expect(requirement('notas').label).toBe('Oficio del primer calificador')
    expect(requirement('notas-2')).toMatchObject({ label: 'Oficio del segundo calificador', category: 'notas-2' })
  })
  it('warns about the no-debt validity only in its own process and in the day and hour request', () => {
    const noticeOf = (workflowId: string) =>
      catalog.workflowDefinitions
        .find((definition) => definition.id === workflowId)!
        [workflowId === 'no-adeudar' ? 'outputs' : 'requirements'].find((item) => item.category === 'no-adeudar')?.notice
    expect(noticeOf('no-adeudar')).toBe('Vale 30 días')
    expect(noticeOf('dia-hora')).toBe('Vigente al enviar')
    expect(noticeOf('aptitud-legal-research')).toBeUndefined()
  })
  it('guides the no-debt form through the integrated system with its contacts', () => {
    const guide = catalog.workflowDefinitions.find((definition) => definition.id === 'no-adeudar')!.guide
    const text = [...guide.steps.map((item) => item.text), ...guide.notes].join(' ')
    for (const fragment of ['SistemaIntegrado', 'Registrar solicitud', 'Avance', '4 columnas digan SI', 'ddlm.montenegro@uta.edu.ec', '3730260', 'DITIC'])
      expect(text).toContain(fragment)
  })
  it('lists the mandatory preliminary pages on the project work cards', () => {
    const lists = catalog.workflowDefinitions
      .flatMap((definition) => definition.requirements)
      .filter((requirement) => requirement.checklist)
    expect(lists.map((requirement) => requirement.label)).toEqual(['Trabajo sin firmas', 'Trabajo final firmado'])
    expect(lists[0].checklist?.items).toHaveLength(10)
  })
  it('shows the Anexo 12 and Anexo 16 rubrics adding up to ten', () => {
    for (const id of ['calificacion', 'defensa']) {
      const rubric = catalog.workflowDefinitions.find((definition) => definition.id === id)!.guide.rubric!
      expect(rubric.criteria.reduce((sum, criterion) => sum + criterion.points, 0)).toBe(10)
    }
  })

})

it('asks each thesis stage for its own document', () => {
  const categoryOf = (workflowId: string, requirementId: string) =>
    workflowDefinitions
      .find((workflow) => workflow.id === workflowId)
      ?.requirements.filter((requirement) => requirement.id === requirementId)
      .map((requirement) => requirement.category)
  expect(categoryOf('biblioteca-revision', 'tesis')).toEqual(['tesis'])
  expect(categoryOf('biblioteca-firma-estudiante', 'firma-estudiante')).toEqual(['tesis-firma-estudiante'])
  expect(categoryOf('biblioteca-decanato', 'decanato-firma')).toEqual(['tesis-decanato'])
  expect(categoryOf('dia-hora', 'tesis-final')).toEqual(['tesis-decanato', 'tesis-decanato'])
  expect(categoryOf('recalificacion-research', 'tesis')).toEqual(['tesis-corregido'])
})

describe('library endorsements by email', () => {
  const byId = (id: string) => workflowDefinitions.find((workflow) => workflow.id === id)!
  it('sends the initial and final endorsement requests to the librarian', () => {
    expect(byId('biblioteca-firma-estudiante')).toMatchObject({
      title: 'Biblioteca: aval inicial',
      dependsOn: ['biblioteca-revision', 'calificacion'],
      submissionEmail: { to: 'md.paredes@uta.edu.ec', subject: 'AVAL INICIAL', fileName: '{{apellidosNombres}} {{cedula}}' },
    })
    expect(byId('biblioteca-firma-estudiante').outputs.map((output) => output.category)).toEqual(['tesis-aval-inicial', 'respuesta'])
    expect(byId('biblioteca-decanato')).toMatchObject({
      title: 'Biblioteca: aval final',
      submissionEmail: { to: 'md.paredes@uta.edu.ec', subject: 'AVAL FINAL', fileName: '{{apellidosNombres}} {{cedula}}' },
    })
  })
  it('collects the four signatures in order and asks the dean with a letter and the id card', () => {
    const signatures = byId('biblioteca-firmas-docentes')
    expect(signatures.collectsSignatures).toBe(true)
    expect(signatures.requirements.map((requirement) => requirement.id)).toEqual([
      'tutor-firma', 'calificador-1-firma', 'calificador-2-firma', 'decanato-firma',
    ])
    expect(signatures.requirements[3]).toMatchObject({
      template: 'oficio-firma-decano',
      requestEmail: { to: 'decanato.fisei@uta.edu.ec' },
      letterAppendices: [{ label: 'cédula', category: 'personal' }],
    })
    expect(signatures.requirements[3].detail).toContain('Ing. Franklin Oswaldo Mayorga Mayorga, Mg.')
    expect(signatures.requirements[3].requestEmail!.paragraphs.join('\n')).toContain(
      'Aprobación del Tribunal de Grado (página 5)',
    )
    expect(signatures.outputs.map((output) => output.category)).toEqual(['tesis-decanato'])
  })
})
