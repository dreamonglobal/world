import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CampaignCards, CampaignProgress } from '../components/CampaignCards';
import { campaigns } from '../campaigns';
import { NotFound } from './NotFound';

export function Campaigns() {
  return (
    <div className="wrap page">
      <h1 className="page-title">Our Campaigns</h1>
      <p className="intro">
        See what local churches and Dream On teams have built together and how far we’ve come toward each
        goal.
      </p>
      <CampaignCards />
    </div>
  );
}

export function CampaignDetails() {
  const { slug } = useParams();
  const campaign = campaigns.find((item) => item.slug === slug);
  if (!campaign) return <NotFound />;

  return (
    <div className="wrap page">
      <Link className="text-link mb-8" to="/campaigns">
        <ArrowLeft size={18} /> All campaigns
      </Link>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <img
          className="aspect-[4/3] w-full rounded-2xl object-cover"
          src={campaign.image}
          alt={campaign.alt}
        />
        <div>
          <h1 className="page-title">{campaign.title}</h1>
          <p className="intro">{campaign.description}</p>
          <CampaignProgress campaign={campaign} />
          <p className="my-7 text-zinc-300">
            Estimated cost per {campaign.unit}{' '}
            <strong className="ml-1 text-white">{campaign.cost}</strong>
          </p>
          <div className="flex flex-wrap gap-4">
            <Link className="btn-primary" to="/donate">
              Donate to Dream On
            </Link>
            <Link className="btn-outline" to={`/contact?topic=${campaign.slug}`}>
              Ask about this campaign
            </Link>
          </div>
        </div>
      </div>
      <section className="mx-auto mt-16 max-w-2xl">
        <h2 className="section-title">{campaign.heading}</h2>
        <p className="my-5 text-lg leading-relaxed text-zinc-300">{campaign.story}</p>
        <Link className="text-link" to={campaign.related}>
          {campaign.relatedTitle} <ArrowRight size={18} />
        </Link>
      </section>
      {campaign.slug === 'people' && (
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <img
            className="aspect-square w-full rounded-xl object-cover"
            src="/images/worship.webp"
            loading="lazy"
            alt="A man with his hands raised in worship"
          />
          <img
            className="aspect-square w-full rounded-xl object-cover"
            src="/images/service.webp"
            loading="lazy"
            alt="A speaker leading a church service"
          />
          <img
            className="col-span-2 aspect-[2/1] w-full rounded-xl object-cover sm:col-span-1 sm:aspect-square"
            src="/images/crowd.webp"
            loading="lazy"
            alt="An evening crowd holding lights overhead"
          />
        </div>
      )}
    </div>
  );
}
