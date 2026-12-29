import { Link } from 'react-router-dom';

export function Logo() {
  return (
    <Link to="/" className="block w-[60px] shrink-0 md:w-[74px]" aria-label="Dream On World home">
      <img src="/download.png" alt="Dream On World" className="w-full invert" />
    </Link>
  );
}
