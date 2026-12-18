const CLASS_COUNT = 200
const videoLessonModules = import.meta.glob('./*VideoLessons.json', {
  import: 'default',
})

const ORDINALS_BELOW_TWENTY = [
  '',
  'First',
  'Second',
  'Third',
  'Fourth',
  'Fifth',
  'Sixth',
  'Seventh',
  'Eighth',
  'Ninth',
  'Tenth',
  'Eleventh',
  'Twelfth',
  'Thirteenth',
  'Fourteenth',
  'Fifteenth',
  'Sixteenth',
  'Seventeenth',
  'Eighteenth',
  'Nineteenth',
]
const CARDINAL_TENS = [
  '',
  '',
  'Twenty',
  'Thirty',
  'Forty',
  'Fifty',
  'Sixty',
  'Seventy',
  'Eighty',
  'Ninety',
]
const ORDINAL_TENS = {
  2: 'Twentieth',
  3: 'Thirtieth',
  4: 'Fortieth',
  5: 'Fiftieth',
  6: 'Sixtieth',
  7: 'Seventieth',
  8: 'Eightieth',
  9: 'Ninetieth',
}

const getOrdinalName = (number) => {
  if (number < 20) return ORDINALS_BELOW_TWENTY[number]
  if (number < 100) {
    const tens = Math.floor(number / 10)
    const units = number % 10
    return units === 0
      ? ORDINAL_TENS[tens]
      : `${CARDINAL_TENS[tens]}${ORDINALS_BELOW_TWENTY[units]}`
  }
  if (number === 100) return 'OneHundredth'
  if (number < 200) return `OneHundred${getOrdinalName(number - 100)}`
  return 'TwoHundredth'
}

export const createClassVideoLessons = (grade, lessons) => {
  if (!Array.isArray(lessons) || lessons.length !== CLASS_COUNT) {
    throw new Error(`Expected ${CLASS_COUNT} ${grade} video lessons.`)
  }

  const idPrefix = grade.toLowerCase().replace(/\s+/g, '-')

  return lessons.map((lesson, index) => {
    const classNumber = index + 1

    return {
      id: `${idPrefix}-${String(classNumber).padStart(3, '0')}`,
      name: `${getOrdinalName(classNumber)}DayClass`,
      classNumber,
      videoId: lesson.videoId,
      videoTitle: lesson.title,
      videoChannel: lesson.channel,
      lessonTopic: lesson.topic,
    }
  })
}

export const loadClassVideoLessons = async (grade, fileName) => {
  const modulePath = `./${fileName}`
  const loadLessons = videoLessonModules[modulePath]

  if (!loadLessons) {
    throw new Error(`${grade} video lesson data is missing (${fileName}).`)
  }

  const lessons = await loadLessons()
  return createClassVideoLessons(grade, lessons)
}
