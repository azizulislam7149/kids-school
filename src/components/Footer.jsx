import { BookOpenCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

const currentYear = new Date().getFullYear()

const Footer = () => (
  <footer
    className="mt-auto bg-[#23332b] px-6 py-10 text-left text-white sm:px-8"
    aria-labelledby="footer-brand"
  >
    <div className="mx-auto max-w-6xl">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.5fr]">
        <section>
          <Link
            className="inline-flex items-center gap-3 text-white no-underline"
            to="/"
          >
            <span className="grid size-11 place-items-center rounded-[14px] bg-white/10 text-[#b8e4a4]">
              <BookOpenCheck size={24} aria-hidden="true" />
            </span>
            <span
              id="footer-brand"
              className="text-xl font-extrabold tracking-tight"
            >
              Kids<span className="text-[#e7a060]">School</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">
            A welcoming place for children to learn, grow, and shine.
          </p>
        </section>

        <nav aria-label="Footer navigation">
          <h2 className="mb-3 text-sm font-bold text-white">Explore</h2>
          <ul className="space-y-2 text-sm text-white/70">
            <li>
              <Link className="no-underline hover:text-white" to="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="no-underline hover:text-white" to="/classes">
                Classes
              </Link>
            </li>
            <li>
              <Link className="no-underline hover:text-white" to="/login">
                Sign in
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Class links">
          <h2 className="mb-3 text-sm font-bold text-white">Our classes</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/70">
            <li>
              <Link className="no-underline hover:text-white" to="/nursery">
                Nursery
              </Link>
            </li>
            <li>
              <Link className="no-underline hover:text-white" to="/kg">
                KG
              </Link>
            </li>
            <li>
              <Link className="no-underline hover:text-white" to="/class-one">
                Class One
              </Link>
            </li>
            <li>
              <Link className="no-underline hover:text-white" to="/class-two">
                Class Two
              </Link>
            </li>
            <li>
              <Link
                className="no-underline hover:text-white"
                to="/class-three"
              >
                Class Three
              </Link>
            </li>
            <li>
              <Link className="no-underline hover:text-white" to="/class-four">
                Class Four
              </Link>
            </li>
            <li>
              <Link className="no-underline hover:text-white" to="/class-five">
                Class Five
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="mt-8 flex flex-col gap-2 border-t border-white/15 pt-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <span>© {currentYear} Kids School</span>
        <span>Learn, grow, shine.</span>
      </div>
    </div>
  </footer>
)

export default Footer
