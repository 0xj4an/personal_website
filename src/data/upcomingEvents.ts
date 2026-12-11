export type EventKind =
  | 'Conference'
  | 'Hackathon'
  | 'Grant'
  | 'Program'
  | 'Pop-up city'
  | 'Call for speakers'
  | 'Course'
  | 'Community call'

export interface EventLink {
  label: string
  url: string
  primary?: boolean
}

export interface UpcomingEvent {
  name: string
  kind: EventKind
  location: string
  dateLabel: string
  // ISO dates (YYYY-MM-DD). Omit for events without confirmed dates.
  start?: string
  end?: string
  // True when only the month is known (start/end span the whole month).
  monthOnly?: boolean
  // Major events on the watchlist, shown first.
  featured?: boolean
  deadline?: string
  deadlineLabel?: string
  applicationsOpen?: boolean
  description: string
  links: EventLink[]
}

// Last reviewed: 2026-12-11. Source of truth: dashboards/events.md on the VPS.
// Only public events with official links. No rumors, no internal deadlines.
export const upcomingEvents: UpcomingEvent[] = [
  // Major events (watchlist)
  {
    name: 'ETHDenver 10',
    kind: 'Conference',
    location: 'Colorado Convention Center, Denver, USA',
    dateLabel: 'Mar 24-25, 2027',
    start: '2027-03-24',
    end: '2027-03-25',
    featured: true,
    applicationsOpen: true,
    description: 'Tenth edition, part of Rendezvous week (Mar 22-26 across downtown Denver). The hackathon is now brAInstorm (Mar 24-25): build with AI, with a separate onchain Ethereum track; applications open in December. Tickets go live in December. Community speaking opens soon: join the speaker list. Also: World Computer Congress Mar 23-24 (delegates only) and trAInstation AI courses. Free for SporkDAO members. Side event calendar opens Feb 1.',
    links: [
      { label: 'Speaker list', url: 'https://ethdenver.com/#speak', primary: true },
      { label: 'brAInstorm waitlist', url: 'https://ethdenver.com/#join-hackathon' },
      { label: 'Ticket updates', url: 'https://ethdenver.com/#get-tickets' },
      { label: 'Rendezvous week', url: 'https://rendezvousweek.com' },
      { label: 'Sponsor', url: 'https://ethdenver.com/#sponsor' },
      { label: 'Official site', url: 'https://ethdenver.com' },
    ],
  },
  {
    name: 'EthCC[10]',
    kind: 'Conference',
    location: 'Palais des Festivals, Cannes, France',
    dateLabel: 'Apr 12-15, 2027',
    start: '2027-04-12',
    end: '2027-04-15',
    featured: true,
    deadline: '2027-01-31',
    deadlineLabel: 'Wave 2 Full Pass 590 EUR until Jan 31. Wave 3 750 EUR from Feb 1. Wave 4 990 EUR from Mar 30',
    applicationsOpen: true,
    description: 'Tenth edition of the Ethereum Community Conference. Speaker applications open since Oct 20, no deadline published (3,000+ applications a year, so apply early). Topics: decentralization, tokenization, privacy, regulation, infrastructure, responsible AI, institutional adoption. Free passes open in early 2027: 400 student passes (random draw, proof of enrollment) and 100 volunteer passes (onsite shifts, first come first served). Day passes only from Feb 1. ETHGlobal Cannes hackathon runs Apr 14-16 alongside.',
    links: [
      { label: 'Apply to speak', url: 'https://ethcc.io/forms/speakers', primary: true },
      { label: 'Tickets', url: 'https://ethcc.io/tickets' },
      { label: 'Volunteer / student access', url: 'https://ethcc.io/tickets#community' },
      { label: 'Sponsor', url: 'https://ethcc.io/forms/sponsors' },
      { label: 'Official site', url: 'https://ethcc.io' },
    ],
  },
  {
    name: 'ETHCluj 2027',
    kind: 'Conference',
    location: 'Cluj Arena, Cluj-Napoca, Romania',
    dateLabel: 'May 12-13, 2027',
    start: '2027-05-12',
    end: '2027-05-13',
    featured: true,
    deadline: '2027-02-28',
    deadlineLabel: 'Early bird tickets until Feb 28',
    applicationsOpen: true,
    description: 'Third edition of "Ethereum for Everyone". Speaker, volunteer, student and partner applications are open, no deadline published. Tracks: security and post-quantum, privacy, AI and Ethereum, usability, DeFi, culture, roadmap and infra.',
    links: [
      { label: 'Apply to speak', url: 'https://forms.gle/cf66in7bbmPxu6dB9', primary: true },
      { label: 'Tickets', url: 'https://luma.com/ETHCluj-2027' },
      { label: 'Volunteer', url: 'https://forms.gle/edV7QfMtzZKdE1VH6' },
      { label: 'Student', url: 'https://forms.gle/iFSkpo5saw3NG2WP7' },
      { label: 'Partner', url: 'https://forms.gle/J8XnHaVWg2mcnNEFA' },
      { label: 'Official site', url: 'https://www.ethcluj.org' },
    ],
  },
  {
    name: 'ETHPrague 2027',
    kind: 'Hackathon',
    location: 'Prague, Czechia',
    dateLabel: 'May 28-30, 2027',
    start: '2027-05-28',
    end: '2027-05-30',
    featured: true,
    description: 'Three days fully focused on the hackathon and builders, exploring Ethereum and AI. No speaker track announced for 2027. Hacker applications and tickets not open yet; subscribe to the newsletter. Road to ETHPrague meetups run in the meantime.',
    links: [
      { label: 'Newsletter', url: 'https://ethprague.com', primary: true },
      { label: 'Road to ETHPrague', url: 'https://luma.com/ethprague' },
    ],
  },
  {
    name: 'Devcon 9',
    kind: 'Conference',
    location: 'CCL Lisbon Congress Centre, Portugal',
    dateLabel: 'Oct 12-14, 2027',
    start: '2027-10-12',
    end: '2027-10-14',
    featured: true,
    description: 'The Ethereum Foundation developer conference comes to Lisbon. Waitlist only: no ticket prices, speaker CFP, scholarships or volunteer applications yet. For Devcon 8 tickets opened May 20, volunteers June 1 and speaker applications in July-August, so expect a similar calendar. ETHGlobal Lisbon runs Oct 13-15.',
    links: [
      { label: 'Join waitlist', url: 'https://devcon.org/lisbon/', primary: true },
      { label: 'Side events (community)', url: 'https://luma.com/devcon' },
      { label: 'Official site', url: 'https://devcon.org' },
    ],
  },

  // Other events and opportunities
  {
    name: 'Solana Breakpoint 2026',
    kind: 'Conference',
    location: 'London, UK',
    dateLabel: 'Nov 15-17, 2026',
    start: '2026-11-15',
    end: '2026-11-17',
    description: 'Solana Breakpoint plus 100+ side events around it.',
    links: [
      { label: 'Side events', url: 'https://miragather.com/Breakpoint2026SideEvents2026', primary: true },
    ],
  },
  {
    name: 'Codigo 402',
    kind: 'Course',
    location: 'Online (Spanish)',
    dateLabel: 'Nov 10-27, 2026',
    start: '2026-11-10',
    end: '2026-11-27',
    applicationsOpen: true,
    description: 'Free 5-session course plus Demo Day by BAF Mexico, Stellar Ambassador Program and Nirium. Build an x402 API and an agent that pays on its own.',
    links: [
      { label: 'Register', url: 'https://luma.com/ljzvwv35', primary: true },
    ],
  },
  {
    name: 'DeCompute',
    kind: 'Conference',
    location: 'Singapore',
    dateLabel: 'Nov 18, 2026',
    start: '2026-11-18',
    end: '2026-11-18',
    description: 'One day on privacy, fraud and AML, and agentic AI, during Singapore FinTech Festival week.',
    links: [
      { label: 'Register', url: 'https://luma.com/decompute-tc6t', primary: true },
    ],
  },
  {
    name: 'ETH Lima Builders Series: De la idea a la dApp',
    kind: 'Call for speakers',
    location: 'Online',
    dateLabel: 'Nov 21, 2026 (CFP rolling)',
    start: '2026-11-21',
    end: '2026-11-21',
    applicationsOpen: true,
    description: 'Virtual session of the ETH Lima Builders Series. The series keeps a rolling call for speakers on Ethereum, Web3 and AI.',
    links: [
      { label: 'Apply to speak', url: 'https://tally.so/r/ODJBxp', primary: true },
      { label: 'Join the session', url: 'https://luma.com/jv3l3a24' },
      { label: 'Series page', url: 'https://www.ethlima.org/es/events/builder-series' },
    ],
  },
  {
    name: 'BNB Chain Build, Demo and Pitch',
    kind: 'Hackathon',
    location: 'Bangkok, Thailand',
    dateLabel: 'Nov 25-27, 2026',
    start: '2026-11-25',
    end: '2026-11-27',
    applicationsOpen: true,
    description: '36-hour hackathon around Binance Blockchain Week. AI, trading and RWA tracks, USD 100K+ in prizes.',
    links: [
      { label: 'Details', url: 'https://www.bnbchain.org/en/blog/bnb-bangkok-build-demo-and-pitch', primary: true },
    ],
  },
  {
    name: 'Aleph Rosario',
    kind: 'Conference',
    location: 'Rosario, Argentina',
    dateLabel: 'Nov 27-28, 2026',
    start: '2026-11-27',
    end: '2026-11-28',
    description: 'Crecimiento brings Aleph to Rosario.',
    links: [
      { label: 'Announcement', url: 'https://x.com/crecimientoar/status/2115187011225375000', primary: true },
    ],
  },
  {
    name: 'Instawards LATAM (November cohort)',
    kind: 'Grant',
    location: 'Online (Stellar)',
    dateLabel: 'November 2026',
    start: '2026-11-01',
    end: '2026-11-30',
    monthOnly: true,
    applicationsOpen: true,
    description: 'BAF and Stellar fund 30-day sprints with up to USD 5,000 in XLM for teams building on Stellar.',
    links: [
      { label: 'Apply', url: 'https://instawards.netlify.app/', primary: true },
    ],
  },
  {
    name: 'Blockchain Life 2026',
    kind: 'Conference',
    location: 'Dubai, UAE',
    dateLabel: 'Dec 1-2, 2026',
    start: '2026-12-01',
    end: '2026-12-02',
    description: '17th edition at Festival Arena, with 100+ side events from Nov 27 to Dec 6.',
    links: [
      { label: 'Official site', url: 'https://blockchain-life.com/', primary: true },
    ],
  },
  {
    name: 'Abu Dhabi Finance Week',
    kind: 'Conference',
    location: 'Al Maryah Island, Abu Dhabi, UAE',
    dateLabel: 'Dec 7-10, 2026',
    start: '2026-12-07',
    end: '2026-12-10',
    description: 'Fifth edition hosted by ADGM, with 70+ events covering capital markets, fintech and digital assets.',
    links: [
      { label: 'Official site', url: 'https://www.adfw.com/', primary: true },
    ],
  },
  {
    name: 'HSC Asset Management Conference',
    kind: 'Conference',
    location: 'Abu Dhabi, UAE',
    dateLabel: 'Dec 9, 2026',
    start: '2026-12-09',
    end: '2026-12-09',
    description: 'Asset management conference during Abu Dhabi Finance Week.',
    links: [
      { label: 'Register', url: 'https://luma.com/HSC_Abu_Dhabi', primary: true },
    ],
  },
  {
    name: 'ReFi DAO year-end network check-in',
    kind: 'Community call',
    location: 'Online',
    dateLabel: 'Dec 9, 2026',
    start: '2026-12-09',
    end: '2026-12-09',
    description: '2026 recap and where ReFi DAO is heading in 2027, with the local node network.',
    links: [
      { label: 'Register', url: 'https://luma.com/qc0hv9de', primary: true },
    ],
  },
  {
    name: 'Prezenti Grants Season 3',
    kind: 'Grant',
    location: 'Online (Celo)',
    dateLabel: 'Open until Dec 29, 2026',
    start: '2026-12-29',
    end: '2026-12-29',
    deadline: '2026-12-29',
    deadlineLabel: 'Applications close Dec 29',
    applicationsOpen: true,
    description: 'Celo ecosystem grants. Frontier pool for AI and agent infrastructure, Anchor pool for scaling proven products on Celo.',
    links: [
      { label: 'Apply to Frontier', url: 'https://frontier.prezenti.xyz', primary: true },
      { label: 'Apply to Anchor', url: 'https://anchor.prezenti.xyz' },
      { label: 'Program details', url: 'https://forum.celo.org/t/prezenti-season-3-is-open-frontier-anchor-and-boost-grants-for-celo/13714' },
    ],
  },
  {
    name: 'masa madre',
    kind: 'Pop-up city',
    location: 'Buenos Aires, Argentina',
    dateLabel: 'Late Mar to mid Apr, 2027',
    start: '2027-03-20',
    end: '2027-04-15',
    applicationsOpen: true,
    description: 'One-month pop-up city for interdisciplinary, international builders. Open call.',
    links: [
      { label: 'Manifesto', url: 'https://airy-marlin-b52.notion.site/masa-madre-manifesto-3eb0645334a7806fb143e6ccc4736aec', primary: true },
    ],
  },

  {
    name: 'Consensus Hong Kong 2027',
    kind: 'Conference',
    location: 'Hong Kong',
    dateLabel: 'Feb 1-3, 2027',
    start: '2027-02-01',
    end: '2027-02-03',
    description: 'CoinDesk Consensus Asia edition. Tickets on sale.',
    links: [
      { label: 'Official site', url: 'https://consensus.coindesk.com', primary: true },
    ],
  },
  {
    name: 'Digital Asset Summit NYC',
    kind: 'Conference',
    location: 'Javits Center North, New York, USA',
    dateLabel: 'Mar 30 - Apr 1, 2027',
    start: '2027-03-30',
    end: '2027-04-01',
    description: 'Blockworks institutional digital assets conference.',
    links: [
      { label: 'Official site', url: 'https://blockworks.com/events', primary: true },
    ],
  },
  {
    name: 'ETHGlobal Cannes',
    kind: 'Hackathon',
    location: 'Cannes, France',
    dateLabel: 'Apr 14-16, 2027',
    start: '2027-04-14',
    end: '2027-04-16',
    description: 'ETHGlobal hackathon during EthCC week. Dates as announced by ETHGlobal; applications not open yet.',
    links: [
      { label: 'ETHGlobal events', url: 'https://ethglobal.com/events', primary: true },
    ],
  },
  {
    name: 'TOKEN2049 Dubai',
    kind: 'Conference',
    location: 'Dubai, UAE',
    dateLabel: 'Apr 21-22, 2027',
    start: '2027-04-21',
    end: '2027-04-22',
    description: 'TOKEN2049 Dubai edition, postponed from 2026.',
    links: [
      { label: 'Official site', url: 'https://token2049.com/dubai', primary: true },
    ],
  },
  {
    name: 'Consensus Miami 2027',
    kind: 'Conference',
    location: 'Miami Beach Convention Center, USA',
    dateLabel: 'May 4-6, 2027',
    start: '2027-05-04',
    end: '2027-05-06',
    applicationsOpen: true,
    description: 'CoinDesk Consensus. Speaker applications are open; deadline not shown on the official page (third-party listings say Mar 19).',
    links: [
      { label: 'Apply to speak', url: 'https://consensus.coindesk.com/speaker-application/', primary: true },
      { label: 'Official site', url: 'https://consensus.coindesk.com' },
    ],
  },
  {
    name: 'ETHConf 2027',
    kind: 'Conference',
    location: 'Javits Center, New York, USA',
    dateLabel: 'Jun 14-16, 2027',
    start: '2027-06-14',
    end: '2027-06-16',
    applicationsOpen: true,
    description: 'ETHGlobal conference on Ethereum and institutional finance. Early bird passes on sale (organizer says dates may still change). ETHGlobal New York hackathon the same week.',
    links: [
      { label: 'Tickets', url: 'https://luma.com/ethconf2027', primary: true },
      { label: 'Official site', url: 'https://ethconf.com' },
    ],
  },
  {
    name: 'Web3Experts Brazil',
    kind: 'Conference',
    location: 'Sao Paulo, Brazil',
    dateLabel: 'Jul 2-4, 2027',
    start: '2027-07-02',
    end: '2027-07-04',
    description: 'Second edition of Web3Experts.',
    links: [
      { label: 'Official site', url: 'https://www.web3experts.com.br/', primary: true },
    ],
  },
  {
    name: 'Bitcoin 2027',
    kind: 'Conference',
    location: 'Nashville, USA',
    dateLabel: 'Jul 15-17, 2027',
    start: '2027-07-15',
    end: '2027-07-17',
    description: 'Bitcoin Magazine annual conference.',
    links: [
      { label: 'Official site', url: 'https://www.b.tc/conference', primary: true },
    ],
  },
  {
    name: 'ETHGlobal Tokyo',
    kind: 'Hackathon',
    location: 'Tokyo, Japan',
    dateLabel: 'Aug 23-25, 2027',
    start: '2027-08-23',
    end: '2027-08-25',
    description: 'ETHGlobal hackathon. Dates as announced by ETHGlobal; applications not open yet.',
    links: [
      { label: 'ETHGlobal events', url: 'https://ethglobal.com/events', primary: true },
    ],
  },
  {
    name: 'Solana Breakpoint 2027',
    kind: 'Conference',
    location: 'Pier 48, San Francisco, USA',
    dateLabel: 'Sep 8-10, 2027',
    start: '2027-09-08',
    end: '2027-09-10',
    description: 'Solana Foundation annual conference.',
    links: [
      { label: 'Official site', url: 'https://solana.com/breakpoint', primary: true },
    ],
  },
  {
    name: 'ETHGlobal Lisbon',
    kind: 'Hackathon',
    location: 'Lisbon, Portugal',
    dateLabel: 'Oct 13-15, 2027',
    start: '2027-10-13',
    end: '2027-10-15',
    description: 'ETHGlobal hackathon during Devcon week. Dates as announced by ETHGlobal; applications not open yet.',
    links: [
      { label: 'ETHGlobal events', url: 'https://ethglobal.com/events', primary: true },
    ],
  },

  // Rolling, no fixed date
  {
    name: 'Arbitrum Mentorship Program, Cohort 2',
    kind: 'Program',
    location: 'Online',
    dateLabel: 'Rolling, limited spots',
    applicationsOpen: true,
    description: '12-week mentorship for teams building on Arbitrum One and Robinhood Chain: product, GTM, growth, fundraising.',
    links: [
      { label: 'Apply', url: 'https://tally.so/r/Xx6xqO', primary: true },
    ],
  },
  {
    name: 'Mozilla Foundation Human-Scale AI incubator',
    kind: 'Grant',
    location: 'Online',
    dateLabel: 'Call for proposals',
    applicationsOpen: true,
    description: 'Mozilla Foundation incubator call for human-scale AI projects.',
    links: [
      { label: 'Call for proposals', url: 'https://www.mozillafoundation.org/en/what-we-do/grantmaking/incubator/human-scale-ai/call-for-proposals/', primary: true },
    ],
  },
]


