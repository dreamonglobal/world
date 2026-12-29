export const crusades = { title: 'Crusades', current: 12, reportedIn: 'June 2026' };

export const campaigns = [
  {
    slug: 'churches',
    title: 'Churches Built',
    image: '/church-building.jpg',
    alt: 'A church taking shape under a new roof frame',
    current: 7,
    reportedIn: 'June 2026',
    goal: 100,
    cost: '$7,000',
    unit: 'church',
    description:
      'We help local congregations build a place to worship, teach and welcome their neighbors.',
    heading: 'A home for a congregation',
    story:
      'A congregation needs space throughout the week. A permanent building gives pastors a place to meet families, children a place to learn and the whole church a place to gather for worship.',
    related: '/blog/hope-in-honduras',
    relatedTitle: 'Read about working with pastors in Honduras',
  },
  {
    slug: 'people',
    title: 'People Reached',
    image: '/images/brazil-crowd.webp',
    alt: 'An outdoor crowd gathered for a Dream On event in Brazil',
    current: 285000,
    reportedIn: 'June 2026',
    goal: 1000000,
    cost: '$20,000',
    unit: 'crusade',
    description:
      'We partner with local churches to share the Gospel through worship, preaching and prayer.',
    heading: 'What happens after the event?',
    story:
      'Our teams work alongside pastors who live in the communities we visit. At leadership conferences, pastors meet one another, study Scripture together and pray for the people they serve long after our teams return home.',
    related: '/blog/brazil-igniting-purpose',
    relatedTitle: 'Read about our work in Brazil',
  },
  {
    slug: 'wells',
    title: 'Water Wells',
    image: '/pakistan-well.jpg',
    alt: 'A hand pump and well platform in a village in Pakistan',
    current: 12,
    reportedIn: 'December 2026',
    goal: 200,
    cost: '$500',
    unit: 'well',
    description:
      'We help villages in Pakistan bring clean water closer to home and share the message of Jesus.',
    heading: 'Water within reach',
    story:
      'In February 2026, our team visited villages in Pakistan where families had little access to clean drinking water. A well close to home cuts the time families spend collecting water. Each well also carries a plaque that shares the Gospel.',
    related: '/blog/grateful-for-pakistan-believing-for-brazil',
    relatedTitle: 'Read the Pakistan field report',
  },
];

export type Campaign = (typeof campaigns)[number];

export function progress(campaign: Campaign) {
  return Number(((campaign.current / campaign.goal) * 100).toFixed(1));
}
