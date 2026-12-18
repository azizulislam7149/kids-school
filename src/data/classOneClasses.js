import { loadClassVideoLessons } from './classVideoLessons.js'

export const getClassOneClasses = () =>
  loadClassVideoLessons('Class 1', 'classOneVideoLessons.json')
