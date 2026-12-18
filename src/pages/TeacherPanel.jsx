const teacherSections = [
  {
    title: 'My Classes',
    description: 'Your assigned classes will appear here.',
  },
  {
    title: 'Attendance',
    description: 'Daily attendance tools will be available here.',
  },
  {
    title: 'Learning Materials',
    description: 'Lesson resources and assignments will be available here.',
  },
]

const TeacherPanel = () => (
  <main className="mx-auto w-full max-w-6xl px-6 py-10 text-left sm:px-8">
    <header className="mb-8">
      <p className="mb-3 text-xs font-bold tracking-[0.18em] text-[#398454]">
        KIDS SCHOOL / TEACHER WORKSPACE
      </p>
      <h1 className="!m-0 !text-4xl !font-extrabold !tracking-tight !text-[#23332b]">
        Teacher Panel
      </h1>
      <p className="mt-4 text-base text-[#59665d]">
        Your classroom tools in one place.
      </p>
    </header>

    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Teacher tools">
      {teacherSections.map(({ title, description }) => (
        <article
          className="rounded-2xl border border-[#f0eee8] bg-[#fffdf8] p-6 shadow-[0_8px_24px_rgb(35_51_43_/_5%)]"
          key={title}
        >
          <h2 className="!m-0 !text-xl !font-bold !text-[#23332b]">{title}</h2>
          <p className="mt-3 text-sm text-[#59665d]">{description}</p>
          <span className="mt-5 inline-flex rounded-full bg-[#f1f3ed] px-3 py-1 text-xs font-semibold text-[#7e8d82]">
            Setup required
          </span>
        </article>
      ))}
    </section>
  </main>
)

export default TeacherPanel
