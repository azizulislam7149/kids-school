import { useState } from 'react'
import { BookOpenCheck, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)
  const navLinkClass = ({ isActive }) =>
    `whitespace-nowrap px-1 py-2 text-[13px] font-semibold no-underline transition-colors hover:text-[#398454] max-[900px]:px-1 max-[900px]:py-3 ${
      isActive ? 'text-[#398454]' : 'text-[#59665d]'
    }`

  return (
    <header className="sticky top-0 z-30 flex min-h-[84px] items-center justify-start gap-6 border-b border-[#f0eee8] bg-[#fffdf8] px-6 text-left max-[900px]:min-h-[72px] max-[900px]:justify-between max-[900px]:gap-0 max-[900px]:px-5">
      <Link
        className="inline-flex shrink-0 items-center gap-[11px] text-[#23332b] no-underline"
        to="/"
        aria-label="Kids School home"
        onClick={closeMenu}
      >
        <span className="grid size-[43px] place-items-center rounded-[14px] bg-[#e4f3d9] text-[#398454]">
          <BookOpenCheck size={25} strokeWidth={2.2} aria-hidden="true" />
        </span>
        <span className="flex flex-col text-[19px] leading-[1.05] font-extrabold tracking-[-0.7px]">
          Kids<span className="text-[#e28b45]">School</span>
          <small className="mt-[5px] text-[8px] font-bold tracking-[1.35px] text-[#7e8d82]">
            LEARN, GROW, SHINE
          </small>
        </span>
      </Link>

      <button
        className="hidden place-items-center rounded-[10px] border-0 bg-[#e4f3d9] p-2 text-[#398454] max-[900px]:grid"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="school-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      <nav
        id="school-navigation"
        className={`flex flex-1 items-center justify-start gap-3 max-[900px]:absolute max-[900px]:top-[calc(100%+1px)] max-[900px]:right-0 max-[900px]:left-0 max-[900px]:max-h-[calc(100vh-72px)] max-[900px]:flex-none max-[900px]:flex-col max-[900px]:items-stretch max-[900px]:gap-0 max-[900px]:overflow-y-auto max-[900px]:border-b max-[900px]:border-[#f0eee8] max-[900px]:bg-[#fffdf8] max-[900px]:px-5 max-[900px]:pt-[10px] max-[900px]:pb-[18px] max-[900px]:shadow-[0_12px_18px_rgb(35_51_43_/_8%)] ${menuOpen ? 'max-[900px]:flex' : 'max-[900px]:hidden'}`}
        aria-label="Main navigation"
      >
        <NavLink className={navLinkClass} to="/" onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink className={navLinkClass} to="/classes" onClick={closeMenu}>
          Classes
        </NavLink>
        <NavLink className={navLinkClass} to="/login" onClick={closeMenu}>
          Sign in
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `ml-auto inline-flex items-center justify-center rounded-full px-4 py-[10px] text-sm font-semibold no-underline transition-colors hover:bg-[#2f7047] max-[900px]:mt-2 max-[900px]:ml-0 ${
              isActive ? 'bg-[#2f7047] text-white' : 'bg-[#398454] text-white'
            }`
          }
          to="/signup"
          onClick={closeMenu}
        >
          Sign up
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
