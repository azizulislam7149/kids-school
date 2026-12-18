import { useState } from 'react'
import { auth, getFirestoreDb, isFirebaseConfigured } from '../firebase.js'
import { ensureNurseryClasses } from '../data/nurseryClasses.js'

const adminSections = [
  {
    title: 'Students',
    description: 'Student record management will be available here.',
  },
  {
    title: 'Teachers',
    description: 'Teacher accounts and class assignments will be available here.',
  },
  {
    title: 'Classes',
    description: 'School class setup and details will be available here.',
  },
]

const getClassErrorMessage = (error) => {
  if (error.code === 'permission-denied') {
    return 'Firestore rules denied access. Allow the signed-in administrator to read and write classSections.'
  }
  if (error.code === 'unauthenticated') {
    return 'Sign in before creating Nursery classes.'
  }
  return error.message || 'Could not save Nursery classes.'
}

const AdminPanel = () => {
  const [isCreatingClasses, setIsCreatingClasses] = useState(false)
  const [classStatus, setClassStatus] = useState('')
  const [classError, setClassError] = useState('')

  const handleCreateNurseryClasses = async () => {
    setClassStatus('')
    setClassError('')

    if (!auth?.currentUser) {
      setClassError('Sign in before creating Nursery classes.')
      return
    }
    if (!isFirebaseConfigured) {
      setClassError('Firebase Firestore is not configured.')
      return
    }

    setIsCreatingClasses(true)
    try {
      const db = await getFirestoreDb()
      if (!db) {
        setClassError('Firebase Firestore is not configured.')
        return
      }

      const { created, updated, total } = await ensureNurseryClasses(db)
      setClassStatus(
        created === 0 && updated === 0
          ? `All ${total} Nursery classes are up to date.`
          : `Created ${created} and updated ${updated} Nursery classes. ${total} classes are now available.`,
      )
    } catch (error) {
      setClassError(getClassErrorMessage(error))
    } finally {
      setIsCreatingClasses(false)
    }
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10 text-left sm:px-8">
      <header className="mb-8">
        <p className="mb-3 text-xs font-bold tracking-[0.18em] text-[#398454]">
          KIDS SCHOOL / ADMINISTRATION
        </p>
        <h1 className="!m-0 !text-4xl !font-extrabold !tracking-tight !text-[#23332b]">
          Admin Panel
        </h1>
        <p className="mt-4 text-base text-[#59665d]">
          School management tools in one place.
        </p>
      </header>

      <section
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        aria-label="Admin tools"
      >
        {adminSections.map(({ title, description }) => (
          <article
            className="rounded-2xl border border-[#f0eee8] bg-[#fffdf8] p-6 shadow-[0_8px_24px_rgb(35_51_43_/_5%)]"
            key={title}
          >
            <h2 className="!m-0 !text-xl !font-bold !text-[#23332b]">
              {title}
            </h2>
            <p className="mt-3 text-sm text-[#59665d]">{description}</p>
            <span className="mt-5 inline-flex rounded-full bg-[#f1f3ed] px-3 py-1 text-xs font-semibold text-[#7e8d82]">
              Setup required
            </span>
          </article>
        ))}
      </section>

      <section className="mt-8 rounded-2xl border border-[#f0eee8] bg-[#fffdf8] p-6">
        <h2 className="!m-0 !text-xl !font-bold !text-[#23332b]">
          Nursery classes
        </h2>
        <p className="mt-3 text-sm text-[#59665d]">
          Create or update 200 Nursery classes named FirstDayClass through
          TwoHundredthDayClass in the Firestore{' '}
          <code>classSections</code> collection, each with a distinct lesson
          video.
        </p>
        <button
          className="mt-5 rounded-full bg-[#398454] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2f7047] disabled:cursor-wait disabled:opacity-60"
          type="button"
          disabled={isCreatingClasses}
          onClick={handleCreateNurseryClasses}
        >
          {isCreatingClasses
            ? 'Saving classes…'
            : 'Create 200 Nursery classes'}
        </button>
        {classStatus && (
          <p className="mt-4 text-sm text-[#27653d]" role="status">
            {classStatus}
          </p>
        )}
        {classError && (
          <p
            className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
            role="alert"
          >
            {classError}
          </p>
        )}
        <p className="mt-4 text-xs text-[#7e8d82]">
          Requires a signed-in account and Firestore rules that permit the
          operation.
        </p>
      </section>
    </main>
  )
}

export default AdminPanel
