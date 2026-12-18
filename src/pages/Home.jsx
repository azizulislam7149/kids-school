import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const Home = () => (
  <main className="mx-auto w-full max-w-6xl px-6 py-10 text-left sm:px-8">
    <section className="mb-12 rounded-[32px] bg-[#e4f3d9] px-8 py-12 sm:px-14 sm:py-16">
      <p className="mb-4 text-xs font-bold tracking-[0.18em] text-[#398454]">
        WELCOME TO KIDS SCHOOL
      </p>
      <h1 className="!m-0 max-w-3xl !text-4xl !font-extrabold !leading-tight !tracking-tight !text-[#23332b] sm:!text-5xl">
        A bright place to learn, grow, and shine.
      </h1>
      <p className="mt-5 max-w-2xl text-base text-[#59665d] sm:text-lg">
        Kids School is a welcoming place for children to explore new ideas,
        build confidence, and enjoy learning at every stage.
      </p>
      <Link
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#398454] px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#2f7047]"
        to="/classes"
      >
        Discover our classes
        <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </section>

    <section aria-labelledby="workspaces-heading">
      <header className="mb-6">
        <h2
          id="workspaces-heading"
          className="!m-0 !text-2xl !font-bold !text-[#23332b] sm:!text-3xl"
        >
          School Workspaces
        </h2>
        <p className="mt-2 text-base text-[#59665d]">
          Open the workspace for your role.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          className="group rounded-2xl border border-[#f0eee8] bg-[#fffdf8] p-6 text-left no-underline shadow-[0_8px_24px_rgb(35_51_43_/_5%)] transition hover:-translate-y-1 hover:shadow-[0_12px_30px_rgb(35_51_43_/_10%)]"
          to="/admin-panel"
        >
          <span className="flex items-center justify-between">
            <span className="text-xl font-bold text-[#23332b]">Admin Panel</span>
            <ArrowUpRight
              className="text-[#398454] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              size={20}
              aria-hidden="true"
            />
          </span>
          <span className="mt-3 block text-sm text-[#59665d]">
            Administration tools are being set up.
          </span>
        </Link>
        <Link
          className="group rounded-2xl border border-[#f0eee8] bg-[#fffdf8] p-6 text-left no-underline shadow-[0_8px_24px_rgb(35_51_43_/_5%)] transition hover:-translate-y-1 hover:shadow-[0_12px_30px_rgb(35_51_43_/_10%)]"
          to="/teacher-panel"
        >
          <span className="flex items-center justify-between">
            <span className="text-xl font-bold text-[#23332b]">Teacher Panel</span>
            <ArrowUpRight
              className="text-[#398454] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              size={20}
              aria-hidden="true"
            />
          </span>
          <span className="mt-3 block text-sm text-[#59665d]">
            Teaching tools are being set up.
          </span>
        </Link>
      </div>
    </section>
  </main>
)

export default Home
