import { Link } from 'react-router-dom';
import { campaigns } from '../campaigns';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black">
      <div className="wrap py-12">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 text-sm sm:gap-10 sm:text-base lg:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-zinc-400">
              Igniting faith, sparking dreams, and transforming lives through the power of Jesus.
            </p>
          </div>
          <div className="grid content-start justify-items-start gap-3 text-zinc-300">
            <h2 className="font-bold text-white">Get involved</h2>
            <Link className="hover:underline" to="/missions">
              Mission trips
            </Link>
            <Link className="hover:underline" to="/donate">
              Donate
            </Link>
            <Link className="hover:underline" to="/blog">
              Stories
            </Link>
            <Link className="hover:underline" to="/#newsletter">
              Newsletter
            </Link>
          </div>
          <div className="grid content-start justify-items-start gap-3 text-zinc-300">
            <h2 className="font-bold text-white">
              <Link to="/campaigns" className="hover:underline">
                Our campaigns
              </Link>
            </h2>
            {campaigns.map((item) => (
              <Link key={item.slug} className="hover:underline" to={`/campaigns/${item.slug}`}>
                {item.title}
              </Link>
            ))}
          </div>
          <div className="col-span-2 space-y-3 sm:col-span-1">
            <h2 className="font-bold">
              <Link to="/contact" className="hover:underline">
                Contact us
              </Link>
            </h2>
            <address className="not-italic leading-relaxed text-zinc-300">
              Dream On: Global
              <br />
              830 Glynwood Road
              <br />
              Wapakoneta, Ohio 45895
            </address>
            <a className="text-link" href="mailto:board@dreamon.world">
              board@dreamon.world
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-zinc-800 pt-6 text-sm text-zinc-400">
          <p>© {new Date().getFullYear()} Dream On World. All rights reserved.</p>
          <p>Dream On World is a registered 501(c)(3) nonprofit.</p>
        </div>
      </div>
    </footer>
  );
}
