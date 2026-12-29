import { ArrowDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CampaignCards } from '../components/CampaignCards';
import { GlobalImpact } from '../components/GlobalImpact';
import { NewsletterSignup } from '../components/NewsletterSignup';
import { campaigns, crusades, impactDate } from '../campaigns';

const team = [
  {
    name: 'Ben Swartz',
    role: 'Co-Founder & President',
    image: '/images/ben-swartz.webp',
  },
  {
    name: 'Jordan Powell',
    role: 'Co-Founder & CEO',
    image: '/images/jordan-powell.webp',
  },
  {
    name: 'Hanna Swartz',
    role: 'CFO',
    image: '/images/hanna-swartz.webp',
  },
  {
    name: 'Ashley Powell',
    role: 'Director of Outreach',
    image: '/images/ashley-powell.webp',
  },
  {
    name: 'Hildo Felix',
    role: 'President of Dream On: Brazil',
    image: '/images/hildo-felix.webp',
  },
  {
    name: 'Thiago Egydio',
    role: 'Vice President of Dream On: Brazil',
    image: '/images/thiago-egydio.webp',
  },
  {
    name: 'John Peak',
    role: 'Director of Media',
    image: '/images/john-peak.webp',
  },
  {
    name: 'Brie Sanders',
    role: 'Director of Social Media',
    image: '/images/brie-sanders.webp',
  },
];

const highlights = [
  ['lights', 'A crowd raising phone lights during worship'],
  ['pizza', 'Volunteers handing out pizza to families'],
  ['prayer', 'A woman praying at a gathering'],
  ['gathering', 'A congregation gathered under a covered pavilion'],
  ['honduras-team', 'A volunteer and a child smiling together'],
  ['speakers', 'Two speakers sharing a message on stage'],
];

export function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[85svh] items-end overflow-hidden bg-black sm:items-center lg:min-h-[min(86svh,920px)]">
        <picture>
          <source media="(max-width: 639px)" srcSet="/images/outreach-small.webp" />
          <img
            src="/images/outreach.webp"
            alt=""
            fetchPriority="high"
            className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-[52%_center] sm:w-[90%] lg:w-4/5"
          />
        </picture>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/45 to-transparent sm:bg-gradient-to-r sm:from-black sm:via-black/65 sm:to-transparent" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/80 via-transparent to-black/30" />
        <div className="wrap pb-12 pt-56 sm:pb-16 sm:pt-36 lg:pt-40">
          <h1 className="text-[clamp(3.3rem,8.4vw,7.6rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            Dream On
            <br />
            World
            <span aria-hidden="true" className="text-red-500">
              .
            </span>
          </h1>
          <p className="mb-8 mt-6 max-w-[26rem] text-lg leading-relaxed text-zinc-100 sm:text-xl lg:max-w-[31rem] lg:text-2xl lg:leading-relaxed">
            Igniting faith, sparking dreams, and transforming lives through the power of Jesus.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-7">
            <Link className="btn-white px-4 sm:px-6" to="/missions">
              Mission trips <ArrowRight size={18} />
            </Link>
            <a
              href="#our-story"
              className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline underline-offset-4"
            >
              Our story <ArrowDown size={18} />
            </a>
          </div>
        </div>
      </section>

      <section
        aria-label={`Impact reported in ${impactDate}`}
        className="border-y border-white/10 bg-black"
      >
        <div className="wrap grid grid-cols-2 gap-y-8 pt-8 sm:grid-cols-4 sm:pt-10">
          {[campaigns[1], campaigns[0], campaigns[2], { title: 'Crusades', current: crusades }].map(
            (item) => (
              <div
                key={item.title}
                className="text-center even:border-l border-zinc-700 sm:[&:not(:first-child)]:border-l"
              >
                <p className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {item.current.toLocaleString('en-US')}
                </p>
                <p className="mt-2 text-sm text-zinc-300">{item.title}</p>
              </div>
            ),
          )}
        </div>
        <p className="mt-5 pb-6 text-center text-sm text-zinc-400">Impact reported in {impactDate}</p>
      </section>

      <section
        id="our-story"
        className="wrap grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24"
      >
        <img
          alt="Dream On co-founders Jordan Powell and Ben Swartz wearing flower garlands in Karachi, Pakistan"
          src="/images/dream-on-founders.webp"
          loading="lazy"
          className="aspect-[3/2] w-full rounded-2xl object-cover"
        />
        <div>
          <h2 className="section-title">Our story</h2>
          <p className="my-5 text-lg leading-relaxed text-zinc-300">
            Dream On began over breakfast in Ohio in 2016. A group of young adults wanted to help people
            find the faith to dream again.
          </p>
          <p className="mb-6 text-lg leading-relaxed text-zinc-300">
            We work with local churches to host nights of worship, train pastors and bring practical help
            to families, from meals in Honduras to water wells in Pakistan.
          </p>
          <Link className="text-link" to="/blog">
            Read our stories <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <section className="wrap pb-16 lg:pb-24">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="section-title">Our campaigns</h2>
          <Link className="text-link" to="/campaigns">
            All campaigns <ArrowRight size={18} />
          </Link>
        </div>
        <CampaignCards home />
      </section>

      <GlobalImpact />

      <section className="wrap py-16 lg:py-24">
        <h2 className="section-title mb-12 text-center">Dream Team</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
          {team.map((member) => (
            <div className="text-center" key={member.name}>
              <img
                src={member.image}
                alt=""
                loading="lazy"
                width="128"
                height="128"
                className="mx-auto mb-4 size-24 rounded-full object-cover sm:size-32"
              />
              <h3 className="font-bold sm:text-lg">{member.name}</h3>
              <p className="mt-1 text-sm text-zinc-400">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pb-16 lg:pb-24">
        <h2 className="section-title mb-8">Event highlights</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {highlights.map(([file, alt]) => (
            <img
              key={file}
              src={`/images/${file}.webp`}
              alt={alt}
              loading="lazy"
              className="aspect-[5/4] w-full rounded-xl object-cover"
            />
          ))}
        </div>
      </section>
      <NewsletterSignup />
    </>
  );
}
