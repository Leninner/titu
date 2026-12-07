function wordsOf(fullName: string) {
  return fullName.trim().split(/\s+/).filter(Boolean)
}

export function surnamesFirst(fullName: string) {
  const words = wordsOf(fullName)
  const givenNames = words.length >= 3 ? words.length - 2 : 1
  return [...words.slice(givenNames), ...words.slice(0, givenNames)].join(' ')
}

export function shortName(fullName: string) {
  const words = wordsOf(fullName)
  return words.length >= 3 ? `${words[0]} ${words[words.length - 2]}` : words.join(' ')
}

const pascal = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('')

// NombreEstudiante_Proceso.zip, the name the faculty expects for a submission package.
export function submissionZipName(fullName: string | undefined, definition: { id: string; stage: string }) {
  const process = definition.id.startsWith('aptitud-legal')
    ? 'AptitudLegal'
    : ['calificadores', 'sustentacion'].includes(definition.stage)
    ? pascal(definition.stage)
    : pascal(definition.id.replace(/-(research|article)$/, ''))
  return `${pascal(fullName ?? '') || 'Estudiante'}_${process}.zip`
}
