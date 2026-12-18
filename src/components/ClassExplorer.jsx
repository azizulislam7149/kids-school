import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { classLinks } from '../data/classes.js'

const ClassExplorer = () => (
  <section
    id="classes"
    className="mt-12 scroll-mt-24"
    aria-labelledby="classes-heading"
  >
    <header className="mb-6">
      <h2
        id="classes-heading"
        className="!m-0 !text-2xl !font-bold !text-[#23332b] sm:!text-3xl"
      >
        Explore our classes
      </h2>
      <p className="mt-2 text-base text-[#59665d]">
        Choose a class to visit its page.
      </p>
    </header>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {classLinks.map(({ label, to }) => (
        <Link
          key={to}
          className="group flex min-h-40 flex-col justify-between rounded-2xl border border-[#f0eee8] bg-[#fffdf8] p-6 text-left no-underline shadow-[0_8px_24px_rgb(35_51_43_/_5%)] transition hover:-translate-y-1 hover:shadow-[0_12px_30px_rgb(35_51_43_/_10%)]"
          to={to}
        >
          <span className="text-xs font-bold tracking-[0.15em] text-[#7e8d82]">
            KIDS SCHOOL
          </span>
          <span className="mt-8 flex items-center justify-between">
            <span className="text-xl font-bold text-[#23332b]">{label}</span>
            <ArrowUpRight
              className="text-[#398454] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              size={20}
              aria-hidden="true"
            />
          </span>
          <span className="mt-2 text-sm text-[#59665d]">Explore class</span>
        </Link>
      ))}
    </div>
  </section>
)

export default ClassExplorer
