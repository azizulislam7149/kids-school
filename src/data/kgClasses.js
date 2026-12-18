import { createClassVideoLessons } from './classVideoLessons.js'

export const getKgClasses = async () => {
  const { default: kgVideoLessons } = await import('./kgVideoLessons.json')
  return createClassVideoLessons('KG', kgVideoLessons)
}
