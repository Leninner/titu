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
