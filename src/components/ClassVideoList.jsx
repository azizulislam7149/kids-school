import { useEffect, useState } from 'react'

const PAGE_SIZE = 20

const ClassVideoCard = ({ classItem }) => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const watchUrl = `https://www.youtube.com/watch?v=${classItem.videoId}`

  return (
    <article className="rounded-xl border border-[#e8ece6] bg-white px-4 py-3">
      <p className="text-sm font-semibold text-[#23332b]">
        {classItem.classNumber}. {classItem.name}
      </p>
      <p className="mt-2 text-sm text-[#59665d]">{classItem.videoTitle}</p>
      <p className="mt-1 text-xs text-[#7e8d82]">
        {classItem.lessonTopic} · {classItem.videoChannel}
      </p>
      <div className="relative mt-3 aspect-video overflow-hidden rounded-lg bg-[#e8ece6]">
        <iframe
          className={`h-full w-full ${isVideoLoaded ? '' : 'invisible'}`}
          src={`https://www.youtube-nocookie.com/embed/${classItem.videoId}`}
          title={`${classItem.name}: ${classItem.videoTitle}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          loading="lazy"
          onLoad={() => setIsVideoLoaded(true)}
          allowFullScreen
        />
        {!isVideoLoaded && (
          <a
            className="absolute inset-0 block"
            href={watchUrl}
            aria-label={`Play ${classItem.videoTitle} in this tab`}
          >
            <img
              className="h-full w-full object-cover"
              src={`https://i.ytimg.com/vi/${classItem.videoId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
            />
            <span className="absolute inset-x-0 bottom-0 bg-black/70 px-3 py-2 text-center text-xs font-semibold text-white">
              Play video in this tab
            </span>
          </a>
        )}
      </div>
    </article>
  )
}

const ClassVideoList = ({ gradeName, loadClasses }) => {
  const [classes, setClasses] = useState([])
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let isActive = true
    const fetchClasses = async () => {
      try {
        const loadedClasses = await loadClasses()
        if (isActive) setClasses(loadedClasses)
      } catch (error) {
        if (isActive) {
          setErrorMessage(
            error.message || `Could not load ${gradeName} classes.`,
          )
        }
      } finally {
        if (isActive) setIsLoading(false)
      }
    }

    void fetchClasses()
    return () => {
      isActive = false
    }
  }, [gradeName, loadClasses])

  const pageCount = Math.ceil(classes.length / PAGE_SIZE)
  const visibleClasses = classes.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  )

  return (
    <section className="mt-8 border-t border-[#e8ece6] pt-6">
      <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="!m-0 !text-xl !font-bold !text-[#23332b]">
          {gradeName} Classes
        </h2>
        {!isLoading && !errorMessage && (
          <span className="rounded-full bg-[#e4f3d9] px-3 py-1 text-xs font-semibold text-[#398454]">
            {classes.length} classes
          </span>
        )}
      </header>

      {isLoading ? (
        <p className="text-sm text-[#59665d]" role="status">
          Loading {gradeName} classes…
        </p>
      ) : errorMessage ? (
        <p
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          role="alert"
        >
          {errorMessage}
        </p>
      ) : (
        <div className="grid gap-3 xl:grid-cols-2 2xl:grid-cols-3">
          {visibleClasses.map((classItem) => (
            <ClassVideoCard classItem={classItem} key={classItem.id} />
          ))}
        </div>
      )}

      {!isLoading && !errorMessage && pageCount > 1 && (
        <nav
          className="mt-5 flex items-center justify-between gap-4"
          aria-label={`${gradeName} class pages`}
        >
          <button
            className="rounded-full border border-[#d9e0d9] px-4 py-2 text-sm font-semibold text-[#398454] disabled:cursor-not-allowed disabled:opacity-50"
            type="button"
            disabled={page === 1}
            onClick={() => setPage((currentPage) => currentPage - 1)}
          >
            Previous
          </button>
          <span className="text-sm text-[#59665d]">
            Page {page} of {pageCount}
          </span>
          <button
            className="rounded-full border border-[#d9e0d9] px-4 py-2 text-sm font-semibold text-[#398454] disabled:cursor-not-allowed disabled:opacity-50"
            type="button"
            disabled={page === pageCount}
            onClick={() => setPage((currentPage) => currentPage + 1)}
          >
            Next
          </button>
        </nav>
      )}
    </section>
  )
}

export default ClassVideoList
