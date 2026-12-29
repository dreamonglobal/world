import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Missions() {
  return (
    <div className="wrap page">
      <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="page-title">Mission Trips</h1>
          <p className="intro">
            Serve alongside local churches. Our teams lead worship, encourage pastors and help families
            with practical needs.
          </p>
          <h2 className="text-2xl font-bold">Planning to go?</h2>
          <p className="mb-6 mt-3 leading-relaxed text-zinc-300">
            Check our GoMethod directory for dates and open applications. If you don’t see a trip, tell
            us where you’d like to serve and when you’re available.
          </p>
          <div className="flex flex-wrap gap-4">
            <a className="btn-primary" href="https://dreamon.gomethod.app/!/">
              Check trip dates <ExternalLink size={17} />
            </a>
            <Link className="btn-outline" to="/contact?topic=missions">
              Ask about a trip
            </Link>
          </div>
        </div>
        <img
          src="/images/intro-2.webp"
          className="aspect-[4/3] w-full rounded-2xl object-cover"
          alt="A Dream On team member listening to a man in Pakistan"
        />
      </section>

      <section className="mt-16 border-t border-zinc-800 pt-12">
        <h2 className="section-title">Stories from the field</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <Link to="/blog/grateful-for-pakistan-believing-for-brazil" className="group">
            <img
              src="/pakistan-mission.jpg"
              className="mb-4 aspect-[2] w-full rounded-xl object-cover"
              loading="lazy"
              alt="An evening gathering on a street in Karachi"
            />
            <h3 className="inline-flex items-center gap-3 text-xl font-semibold group-hover:underline">
              Prayer and outreach in Pakistan <ArrowRight className="shrink-0 text-red-400" />
            </h3>
          </Link>
          <Link to="/blog/hope-in-honduras" className="group">
            <img
              src="/hope-in-honduras.jpg"
              className="mb-4 aspect-[2] w-full rounded-xl object-cover"
              loading="lazy"
              alt="Two children smiling in Honduras"
            />
            <h3 className="inline-flex items-center gap-3 text-xl font-semibold group-hover:underline">
              Serving families in Honduras <ArrowRight className="shrink-0 text-red-400" />
            </h3>
          </Link>
        </div>
      </section>
      <section className="mt-16 max-w-2xl">
        <h2 className="section-title">Support a team from home</h2>
        <p className="mt-4 mb-6 text-lg leading-relaxed text-zinc-300">
          Pray for our teams as they travel and for the pastors who serve their communities year-round.
          Gifts to Dream On help support mission trips, local outreach and evangelism.
        </p>
        <Link className="text-link" to="/donate">
          Give to Dream On <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}
