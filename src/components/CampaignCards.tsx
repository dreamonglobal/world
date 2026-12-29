import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { campaigns, impactDate, progress, type Campaign } from '../campaigns';

export function CampaignProgress({ campaign }: { campaign: Campaign }) {
  const percent = progress(campaign);
  return (
    <div>
      <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold tabular-nums">
        <span>
          {campaign.current.toLocaleString('en-US')} of {campaign.goal.toLocaleString('en-US')}
        </span>
        <span className="text-zinc-300">{percent}%</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-700">
        <div className="h-full bg-red-500" style={{ width: `${Math.min(percent, 100)}%` }} />
      </div>
      <p className="mt-3 text-xs text-zinc-400">Reported in {impactDate}</p>
    </div>
  );
}

export function CampaignCards({ home = false }: { home?: boolean }) {
  const Heading = home ? 'h3' : 'h2';
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {campaigns.map((campaign) => (
        <Link
          key={campaign.slug}
          to={`/campaigns/${campaign.slug}`}
          className="group flex flex-col overflow-hidden rounded-2xl bg-zinc-900 transition hover:bg-zinc-800"
        >
          <img
            src={campaign.image}
            alt={campaign.alt}
            loading={home ? 'lazy' : 'eager'}
            className="aspect-[1.7] w-full object-cover"
          />
          <div className="flex flex-1 flex-col p-5 lg:p-7">
            <div className="flex items-center justify-between gap-2">
              <Heading className="text-xl font-bold lg:text-2xl">{campaign.title}</Heading>
              <ArrowUpRight className="shrink-0 text-red-400 group-hover:text-white" />
            </div>
            <p className="mb-8 mt-3 flex-1 leading-relaxed text-zinc-300">{campaign.description}</p>
            <CampaignProgress campaign={campaign} />
          </div>
        </Link>
      ))}
    </div>
  );
}
