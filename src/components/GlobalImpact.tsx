import { lazy, Suspense, useState } from 'react';
import { ArrowUpRight, Globe2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Globe = lazy(() => import('./MissionGlobe'));

const places = [
  {
    name: 'Pakistan',
    lat: 30.4,
    lng: 69.3,
    text: 'In February 2026, our team trained pastors, prayed with families at a street gathering in Karachi and visited villages where clean water is scarce.',
    link: '/blog/grateful-for-pakistan-believing-for-brazil',
    label: 'Read the trip report',
  },
  {
    name: 'Brazil',
    lat: -14.2,
    lng: -51.9,
    text: 'In Campinas, local churches have welcomed our teams for worship nights, youth conferences and leadership training.',
    link: 'https://www.dreamonbrazil.com/',
    label: 'Visit Dream On Brazil',
  },
  {
    name: 'Honduras',
    lat: 15.2,
    lng: -86.2,
    text: 'We’ve worked with local pastors to serve meals, host women’s conferences and bring families together for the Dream On Party.',
    link: '/blog/hope-in-honduras',
    label: 'Read about Honduras',
  },
  {
    name: 'Guatemala',
    lat: 15.8,
    lng: -90.2,
    text: 'In 2018 we supported relief efforts after the volcanic eruption and partnered with churches in Guatemala City for Sueños, a gathering about faith and purpose.',
    link: '/blog/feeding-the-future',
    label: 'Read about our feeding program',
  },
  {
    name: 'Dominican Republic',
    lat: 18.7,
    lng: -70.2,
    text: 'In 2023 we brought together churches and families in the Dominican Republic for worship, teaching and community outreach.',
    link: '/campaigns/people',
    label: 'Explore our outreach',
  },
  {
    name: 'United States',
    lat: 40.6,
    lng: -84.2,
    text: 'Dream On began in Ohio. Our events have included Lifted Up in Wapakoneta, worship gatherings in Urbana and Nights of Praise in Fostoria and Clyde.',
    link: '/contact',
    label: 'Ask about local events',
  },
];

export type Place = (typeof places)[number];

export function GlobalImpact() {
  const [place, setPlace] = useState(places[0]);
  const [showGlobe, setShowGlobe] = useState(false);

  return (
    <section className="bg-zinc-900">
      <div className="wrap grid items-center gap-8 py-16 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="section-title">Where we’ve served</h2>
          <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Select a country">
            {places.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setPlace(item)}
                aria-pressed={place === item}
                className="min-h-11 rounded-full border border-zinc-500 px-4 py-2 text-sm font-semibold hover:border-white aria-pressed:bg-white aria-pressed:text-black"
              >
                {item.name}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="mt-8">
            <h3 className="text-2xl font-bold">{place.name}</h3>
            <p className="my-4 text-lg leading-relaxed text-zinc-300">{place.text}</p>
            <Link className="text-link" to={place.link}>
              {place.label}
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
        <div className="relative flex flex-col items-center">
          {showGlobe ? (
            <Suspense
              fallback={
                <p role="status" className="py-24">
                  Loading globe…
                </p>
              }
            >
              <Globe places={places} selected={place} onSelect={setPlace} />
            </Suspense>
          ) : (
            <img
              src="/images/crowd.webp"
              loading="lazy"
              alt="Worshippers holding up phone lights"
              className="aspect-[3/2] w-full rounded-2xl object-cover"
            />
          )}
          <button
            className={`btn-white ${showGlobe ? 'mt-4' : 'absolute bottom-5'}`}
            aria-expanded={showGlobe}
            onClick={() => setShowGlobe(!showGlobe)}
          >
            <Globe2 size={20} /> {showGlobe ? 'Close globe' : 'Explore the globe'}
          </button>
        </div>
      </div>
    </section>
  );
}
