import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import { Logo } from './Logo';

const links = [
  ['/', 'Home'],
  ['/missions', 'Missions'],
  ['/campaigns', 'Campaigns'],
  ['/blog', 'Blog'],
  ['/contact', 'Contact Us'],
];

export function Navigation() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={
        pathname === '/' ? 'absolute inset-x-0 top-0 z-20' : 'relative z-20 border-b border-white/10'
      }
    >
      <nav
        aria-label="Main"
        className="wrap flex min-h-20 items-center justify-between gap-4 py-4 md:py-5"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(event) => {
          if (open && event.key === 'Escape') {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <Logo />
        <div className="ml-auto flex items-center gap-3 md:order-last md:ml-4">
          <Link to="/donate" className="btn-primary min-h-11 px-5 py-2" onClick={() => setOpen(false)}>
            <Heart size={17} aria-hidden="true" /> Donate
          </Link>
          <button
            ref={toggle}
            type="button"
            className="grid size-11 place-items-center md:hidden"
            onClick={() => setOpen(!open)}
            aria-controls="navigation-links"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        <div
          id="navigation-links"
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[65dvh] flex-col overflow-auto bg-zinc-950 px-5 py-4 shadow-xl md:static md:ml-auto md:flex md:max-h-none md:flex-row md:gap-5 md:overflow-visible md:bg-transparent md:p-0 md:shadow-none lg:gap-9`}
        >
          {links.map(([path, label]) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setOpen(false)}
              className="py-3 font-semibold text-white hover:underline underline-offset-8 aria-[current=page]:underline decoration-red-400 decoration-2"
            >
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
