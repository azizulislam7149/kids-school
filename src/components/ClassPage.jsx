import { NavLink } from 'react-router-dom'
import { classLinks } from '../data/classes.js'

const ClassPage = ({ title, children }) => (
  <main className="mx-auto flex w-full max-w-6xl items-start gap-8 px-6 py-10 text-left sm:px-8 max-[768px]:flex-col">
    <aside className="sticky top-[104px] w-56 shrink-0 rounded-2xl border border-[#f0eee8] bg-[#fffdf8] p-4 max-[768px]:static max-[768px]:w-full">
      <h2 className="!m-0 !mb-3 !text-lg !font-bold !text-[#23332b]">
        Classes
      </h2>
      <nav
        className="flex flex-col gap-1 max-[768px]:grid max-[768px]:grid-cols-2"
        aria-label="Class navigation"
      >
        {classLinks.map(({ label, to }) => (
          <NavLink
            key={to}
            className={({ isActive }) =>
              `rounded-xl px-3 py-2 text-sm font-medium no-underline transition-colors hover:bg-[#e4f3d9] hover:text-[#398454] ${
                isActive
                  ? 'bg-[#e4f3d9] text-[#398454]'
                  : 'text-[#59665d]'
              }`
            }
            to={to}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>

    <section className="min-w-0 flex-1 rounded-3xl bg-[#fffdf8] p-8 shadow-[0_12px_30px_rgb(35_51_43_/_8%)] sm:p-14">
      <p className="mb-3 text-xs font-bold tracking-[0.18em] text-[#398454]">
        KIDS SCHOOL / LEARN, GROW, SHINE
      </p>
      <h1 className="!m-0 !text-4xl !font-extrabold !tracking-tight !text-[#23332b] sm:!text-5xl">
        {title}
      </h1>
      <p className="mt-4 text-base text-[#59665d] sm:text-lg">
        Welcome to {title}, a place to learn, grow, and shine.
      </p>
      {children}
    </section>
  </main>
)

export default ClassPage
