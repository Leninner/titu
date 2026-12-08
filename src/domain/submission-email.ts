import { modalityLabels, type RequestEmail, type Requirement, type StudentProfile, type TaskRecord, type WorkflowDefinition, type Workspace } from './types'
import { taskInputs } from './workflow'
import { shortName, surnamesFirst } from './student-name'
import { extensionOf, submissionEntries } from './submission-entries'
import { evidenceIdsForTask } from './task-evidence'

export function buildSubmissionEmail(
  definition: WorkflowDefinition,
  task: TaskRecord,
  workspace: Workspace,
) {
  const profile = workspace.profile
  const values = emailValues(profile)
  const selectedIds = evidenceIdsForTask(task, definition, workspace)
  const files = submissionEntries(definition, workspace, selectedIds)
  const custom = definition.submissionEmail
  const fileName = custom?.fileName && fillPlaceholders(custom.fileName, values)
  const subject = custom
    ? fillPlaceholders(custom.subject, emailValues(profile))
    : `${definition.title}${profile?.nombres ? ` | ${profile.nombres}` : ''}`
  const tutorReview = ['desarrollo', 'informe-final'].includes(definition.id)
  const greeting = custom?.greeting ?? (tutorReview && profile?.tutor ? `Estimado/a ${profile.tutor}:` : 'Estimados/as:')
  const purpose = custom
    ? fillPlaceholders(custom.purpose, values)
    : tutorReview
    ? 'Comparto el informe de avance de mi trabajo de titulación para su revisión y firma.'
    : `Remito la documentación correspondiente al trámite «${definition.title}», para su revisión.`
  // A purpose written with the student's data already says who they are and what they study.
  const context = custom?.purpose.includes('{{')
    ? ''
    : [profile?.carrera && `Carrera: ${profile.carrera}`, profile?.tema && `Tema aprobado: ${profile.tema}`]
        .filter(Boolean)
        .join('\n')
  // Workflows with official file names list the whole package as it must be sent, numbered like the ZIP.
  const required = taskInputs(definition, workspace).filter(
    (requirement) => requirement.category && !requirement.optional,
  )
  const official = required.some((requirement) => requirement.submissionName) ? required : []
  const officialName = (requirement: Requirement) => requirement.submissionName ?? requirement.label
  const filesIn = (category: string) =>
    selectedIds.filter((id) => {
      const version = workspace.versions.find((item) => item.id === id)
      return workspace.documents.find((document) => document.id === version?.documentId)?.category === category
    }).length
  // Requirements that take several files (monthly reports, exam resolutions) repeat with a number, as in the ZIP.
  const officialNames = official.flatMap((requirement) => {
    const count = filesIn(requirement.category!)
    return count > 1
      ? Array.from({ length: count }, (_, index) => `${officialName(requirement)} ${index + 1}`)
      : [officialName(requirement)]
  })
  const attachmentLines = official.length
    ? officialNames.map((name, index) => `${index + 1}. ${name}`)
    : files.map((entry) => (fileName ? `${fileName}${extensionOf(entry.name)}` : entry.name))
  const attachmentList = attachmentLines.length
    ? attachmentLines.join('\n')
    : '[Agregar los documentos antes de enviar]'
  const signature = [
    profile?.nombres || '[Tu nombre]',
    profile?.cedula && `C.I. ${profile.cedula}`,
    profile?.email,
  ]
    .filter(Boolean)
    .join('\n')
  const body = [
    greeting,
    purpose,
    context,
    `${custom?.attachmentsIntro ?? 'Documentos adjuntos:'}\n${attachmentList}`,
    custom?.closing ?? 'Agradezco la confirmación de recepción. Quedo atento/a a cualquier observación.',
    `Atentamente,\n${signature}`,
  ]
    .filter(Boolean)
    .join('\n\n')
  return {
    to: custom?.to,
    subject,
    fileName,
    body,
    attachmentCount: files.length,
    fullText: `Asunto: ${subject}\n\n${body}`,
  }
}

type EmailValues = StudentProfile & { nombreCorto: string; apellidosNombres: string; modalidadNombre: string }

const placeholderLabels: Partial<Record<keyof EmailValues, string>> = {
  nombres: 'Tu nombre',
  nombreCorto: 'Tu nombre',
  apellidosNombres: 'Tus apellidos y nombres',
  cedula: 'Tu número de cédula',
  carrera: 'Tu carrera',
  tutor: 'Nombre del tutor',
}

function emailValues(profile: StudentProfile | null): Partial<EmailValues> {
  if (!profile) return {}
  return {
    ...profile,
    nombreCorto: shortName(profile.nombres),
    apellidosNombres: surnamesFirst(profile.nombres),
    modalidadNombre: modalityLabels[profile.modalidad],
  }
}

function fillPlaceholders(text: string, values: Partial<EmailValues>) {
  return text.replace(/\{\{(\w+)\}\}(\.?)/g, (_, key: keyof EmailValues, period: string) => {
    const value = String(values[key] || `[${placeholderLabels[key] ?? key}]`)
    return period && value.endsWith('.') ? value : `${value}${period}`
  })
}

export function buildRequestEmail(email: RequestEmail, profile: StudentProfile | null) {
  const values = emailValues(profile)
  const signature = `${email.closing ?? 'Atentamente,'}\n{{nombreCorto}}`
  const body = [...email.paragraphs, signature].map((text) => fillPlaceholders(text, values)).join('\n\n')
  return { to: email.to, subject: fillPlaceholders(email.subject, values), body }
}
