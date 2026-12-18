import { createClassVideoLessons } from './classVideoLessons.js'

const CLASS_COUNT = 200
const SECTION_COLLECTION = 'classSections'
const IDS_PER_QUERY = 30

export const getNurseryClasses = async () => {
  const { default: nurseryVideoLessons } = await import(
    './nurseryVideoLessons.json'
  )
  return createClassVideoLessons('Nursery', nurseryVideoLessons)
}

export const ensureNurseryClasses = async (db) => {
  const {
    collection,
    doc,
    documentId,
    getDocs,
    query,
    serverTimestamp,
    where,
    writeBatch,
  } = await import('firebase/firestore')
  const classes = await getNurseryClasses()
  const sectionsRef = collection(db, SECTION_COLLECTION)
  const idChunks = []

  for (let index = 0; index < classes.length; index += IDS_PER_QUERY) {
    idChunks.push(classes.slice(index, index + IDS_PER_QUERY).map(({ id }) => id))
  }

  const existingSnapshots = await Promise.all(
    idChunks.map((ids) =>
      getDocs(query(sectionsRef, where(documentId(), 'in', ids))),
    ),
  )
  const existingSections = new Map(
    existingSnapshots.flatMap((snapshot) =>
      snapshot.docs.map((section) => [section.id, section.data()]),
    ),
  )
  const missingSections = classes.filter(
    ({ id }) => !existingSections.has(id),
  )
  const sectionsToUpdate = classes.filter(
    ({
      id,
      name,
      classNumber,
      videoId,
      videoTitle,
      videoChannel,
      lessonTopic,
    }) => {
      const existing = existingSections.get(id)
      return (
        existing &&
        (existing.name !== name ||
          existing.gradeLevel !== 'Nursery' ||
          existing.classNumber !== classNumber ||
          existing.videoId !== videoId ||
          existing.videoTitle !== videoTitle ||
          existing.videoChannel !== videoChannel ||
          existing.lessonTopic !== lessonTopic)
      )
    },
  )

  if (missingSections.length === 0 && sectionsToUpdate.length === 0) {
    return { created: 0, updated: 0, total: CLASS_COUNT }
  }

  const batch = writeBatch(db)
  missingSections.forEach((classItem) => {
    const {
      id,
      name,
      classNumber,
      videoId,
      videoTitle,
      videoChannel,
      lessonTopic,
    } = classItem
    batch.set(doc(db, SECTION_COLLECTION, id), {
      name,
      gradeLevel: 'Nursery',
      classNumber,
      videoId,
      videoTitle,
      videoChannel,
      lessonTopic,
      createdAt: serverTimestamp(),
    })
  })
  sectionsToUpdate.forEach(
    ({
      id,
      name,
      classNumber,
      videoId,
      videoTitle,
      videoChannel,
      lessonTopic,
    }) => {
      batch.update(doc(db, SECTION_COLLECTION, id), {
        name,
        gradeLevel: 'Nursery',
        classNumber,
        videoId,
        videoTitle,
        videoChannel,
        lessonTopic,
      })
    },
  )

  await batch.commit()
  return {
    created: missingSections.length,
    updated: sectionsToUpdate.length,
    total: CLASS_COUNT,
  }
}
