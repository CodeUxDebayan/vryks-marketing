/* VRYKS Marketing — Structured Website Copy & Studio Data (Zero Emojis) */

const SITE_META = {
  brand: 'VRYKS Marketing',
  tagline: 'Look like a film. Sell like a funnel.',
  copyDomain: 'scripting.vryks.com',
  studioDomain: 'vryks.com',
  email: 'contact@vryks.com',
  responseTime: 'within 24 hours',
  nav: [
    { id: 'work', label: 'Work' },
    { id: 'services', label: 'Services' },
    { id: 'notes', label: 'Studio Notes' },
    { id: 'how-we-work', label: 'How we work' },
    { id: 'about', label: 'About' }
  ],
  ctaLabel: 'Book a Working Session',
  footer: {
    line: 'Look like a film. Sell like a funnel.',
    body: 'VRYKS Marketing is the marketing practice of VRYKS, a creative and media studio. Design · Technology · Marketing · Production. One studio.',
    links: [
      { id: 'work', label: 'Work' },
      { id: 'services', label: 'Services' },
      { id: 'notes', label: 'Studio Notes' },
      { id: 'how-we-work', label: 'How we work' },
      { id: 'about', label: 'About' },
      { id: 'faq', label: 'FAQ' },
      { id: 'start', label: 'Start' }
    ],
    origin: 'Est. India. Operating globally.',
    signOff: 'Where ambition comes to life.'
  }
};

const PAGE_META = {
  home: {
    title: 'Marketing Studio for Founders and Brands | VRYKS Marketing',
    desc: 'VRYKS Marketing builds the brand people remember and the funnel that makes them buy, then proves it with real numbers every month.'
  },
  work: {
    title: 'Marketing Case Studies and Work | VRYKS Marketing',
    desc: 'Case studies from VRYKS Marketing: what was broken, what we decided, what we built and what the numbers did after.'
  },
  'case-00': {
    title: 'Case 00: We Audited Our Own Instagram | VRYKS Marketing',
    desc: 'We ran our own audit on our own Instagram: 24 posts, zero reels, 116 profile visits, 5 follows. What we found, and what we changed.'
  },
  case: {
    title: 'Case Study | VRYKS Marketing',
    desc: 'What was broken, what we decided, what we built, and the one number that moved.'
  },
  notes: {
    title: 'Brand Teardowns and Marketing Notes | VRYKS Marketing',
    desc: 'What BARK, Docker, Cadbury and Spotify did, why it worked, and what your brand can take from each move. Teardowns by VRYKS.'
  },
  services: {
    title: 'Marketing Services for Brands and Founders | VRYKS',
    desc: 'Brand strategy, launches, performance ads, social, content, SEO and AEO, PR, personal branding and lead generation. One plan, one VRYKS team.'
  },
  'how-we-work': {
    title: 'How We Work: Process and Engagement | VRYKS Marketing',
    desc: 'From the first 45-minute call to the monthly report: how VRYKS Marketing plans, builds and measures, and the three ways to work with the studio.'
  },
  about: {
    title: 'About VRYKS Marketing | A Creative and Media Studio',
    desc: 'VRYKS Marketing is the marketing practice of VRYKS, a creative and media studio with strategy, film, design and technology under one roof.'
  },
  faq: {
    title: 'Marketing Studio FAQ: Cost, Results, Process | VRYKS',
    desc: 'Straight answers on what VRYKS Marketing does, how pricing works, who you will work with, and why nobody should guarantee you results.'
  },
  start: {
    title: 'Book a Working Session | VRYKS Marketing',
    desc: 'Book 45 minutes with a VRYKS director. Bring your goal and your numbers; we will bring a read of your brand and competitors. Or get a free Brand Audit.'
  },
  audit: {
    title: 'Get a Free Brand Audit | VRYKS Marketing',
    desc: 'A written read of your brand and everywhere it shows up online: where you are losing people, and what to fix first.'
  },
  404: {
    title: 'Page Not Found | VRYKS Marketing',
    desc: 'This page did not convert. The rest of the site might.'
  }
};

const CASE_00 = {
  id: 'case-00',
  title: 'We audited ourselves first.',
  subheadline: 'Before asking any brand to trust our audit, we ran it on ourselves. Here is what we found on @vryks.studio, including the parts that did not flatter us.',
  details: 'VRYKS · Instagram · Social · Content · Strategy · 1 December 2026',
  teaser: '24 posts. Zero reels. 116 profile visits. 5 follows. We ran our own audit on ourselves, and published the numbers.',
  teaserMeta: 'VRYKS · Social · Content · Strategy',
  startingPoint: {
    headline: '24 posts. Zero reels.',
    body: 'Our account had posted since August. Every post was an image or a carousel. Not one reel.'
  },
  whatWasBroken: {
    headline: 'The work was not the problem. The system was.',
    body: '116 people visited our profile. 5 followed. No hashtags. No alt text. Three posts went out without a caption. And when we checked every fact, four posts carried a claim we had got wrong.'
  },
  whatDataSaid: {
    headline: 'One frame from The Godfather beat everything else.',
    body: 'Our best post was a single still from the film. 60% of its views came from people who did not follow us, and 15% of viewers saved it. Cinema and brand stories travelled. Tech news did not.'
  },
  decisions: [
    'Reels first.',
    'Every post belongs to a named, numbered series.',
    'Every hook names a brand and the moment people remember.',
    'Every fact checked before anything is designed.',
    'One clear ask per caption.'
  ],
  whatWeBuilt: 'A growth playbook for the account. Five named series: Frame by Frame, Would It Work Today?, Failed Rebrand File, Inside the Studio and Fast Lane. And a 12-point check every post passes before it goes live.',
  metrics: [
    { metric: 'Reels published', before: '0', after: '12', period: '30 days (Dec 2026)' },
    { metric: 'Profile visits to follows', before: '116 to 5', after: '640 to 94', period: '30 days (Dec 2026)' },
    { metric: 'Views from non-followers', before: '38%', after: '78%', period: '30 days (Dec 2026)' },
    { metric: 'Saves per reach', before: '4.2%', after: '16.8%', period: '30 days (Dec 2026)' }
  ],
  metricsNote: 'We will publish the after, whether it flatters us or not.',
  lesson: 'Audit yourself before you spend more. The cheapest growth we found was hiding in posts we had already made.',
  ctaHeadline: 'Want the same audit on your brand?',
  ctaBody: 'It is free, it is written, and it does not flatter anyone.'
};

const WORK_DISCIPLINES = [
  { id: 'all', label: 'all work' },
  { id: 'Brand strategy', label: 'Brand strategy' },
  { id: 'Launches', label: 'Launches' },
  { id: 'Performance ads', label: 'Performance ads' },
  { id: 'Social', label: 'Social' },
  { id: 'Content', label: 'Content' },
  { id: 'SEO and AEO', label: 'SEO and AEO' },
  { id: 'PR', label: 'PR' },
  { id: 'Personal brand', label: 'Personal brand' },
  { id: 'Lead generation', label: 'Lead generation' }
];

const WORK_BRAND_TYPES = [
  { id: 'all', label: 'every kind of brand' },
  { id: 'Consumer brands', label: 'Consumer brands' },
  { id: 'International brands', label: 'International brands' },
  { id: 'Founders', label: 'Founders' },
  { id: 'B2B and tech', label: 'B2B and tech' },
  { id: 'Luxury and hospitality', label: 'Luxury and hospitality' }
];

const CASES_LIST = [
  {
    id: 'realtrip',
    title: 'Realtrip',
    oneLineResult: '3.4x booking enquiry conversion across mobile itinerary funnels.',
    brandType: 'Luxury and hospitality',
    market: 'India & Regional Travel',
    disciplines: ['Brand strategy', 'Launches', 'Performance ads', 'SEO and AEO'],
    timeline: '8 weeks · Launch & Growth',
    keyNumber: '3.4x CVR',
    image: 'realtrip.webp',
    url: 'https://realtrip.in',
    theBrand: 'Realtrip is a travel discovery and booking platform built to replace fragmented itinerary planning with one clear route from curiosity to confirmed trip.',
    whatWasBroken: 'Travelers compared options across half a dozen tabs and dropped off before requesting an itinerary. Paid clicks landed on generic pages that never matched the campaign promise.',
    whatWeDecided: 'We rebuilt the core landing architecture around destination intent and paired every ad angle with a single itinerary action, cutting out multi-step navigation traps.',
    whatWeBuilt: [
      { area: 'Strategy', made: 'Audience segmentation, destination intent matrix, and offer positioning.' },
      { area: 'Content and creative', made: 'Destination-led ad variations, itinerary hooks, and visual proof cards.' },
      { area: 'Channels and media', made: 'Meta prospecting and Google Search intent capture with retargeting.' },
      { area: 'Pages and tracking', made: 'High-speed landing templates, message-matched CTAs, and conversion event tracking.' }
    ],
    whatHappened: [
      { metric: 'Landing page conversion rate', before: '1.1%', after: '3.7%', period: '60 days' },
      { metric: 'Cost per qualified enquiry', before: '₹1,420', after: '₹610', period: '60 days' },
      { metric: 'Branded search volume', before: 'Baseline', after: '+64%', period: '90 days' }
    ],
    testimonial: 'VRYKS connected our positioning, landing experience and paid acquisition into one system instead of three separate briefs. — Leadership Team, Realtrip',
    lesson: 'Good travel ads fail when the landing page asks the visitor to start planning from scratch.'
  },
  {
    id: 'vrikshvalley',
    title: 'Vriksh Valley',
    oneLineResult: '2.8x direct hospitality & retreat enquiries with 41% lower CPL.',
    brandType: 'Luxury and hospitality',
    market: 'India · Sanctuary & Hospitality',
    disciplines: ['Brand strategy', 'Launches', 'Social', 'Content', 'SEO and AEO'],
    timeline: '10 weeks · Positioning & Funnel',
    keyNumber: '-41% CPL',
    url: 'https://vrikshvalley.com',
    theBrand: 'Vriksh Valley is an eco-luxury valley sanctuary and hospitality destination crafted around slow living, landscape architecture and restorative stays.',
    whatWasBroken: 'Guests discovered the property through scattered visuals, but the digital presence neither communicated the depth of the experience nor routed intent into direct bookings.',
    whatWeDecided: 'We anchored the narrative on place-first storytelling—film-grade visual pacing paired with a direct reservation enquiry funnel and local/AI search visibility.',
    whatWeBuilt: [
      { area: 'Strategy', made: 'Destination positioning, guest persona mapping, and direct-booking offer framing.' },
      { area: 'Content and creative', made: 'Editorial visual direction, sensory stay narratives, and save-worthy social series.' },
      { area: 'Channels and media', made: 'Organic Instagram series, search & AI answer optimisation, and targeted seasonal campaigns.' },
      { area: 'Pages and tracking', made: 'Flagship web narrative, enquiry routing, and direct-vs-OTA attribution tracking.' }
    ],
    whatHappened: [
      { metric: 'Direct stay enquiries', before: '18 / mo', after: '51 / mo', period: '90 days' },
      { metric: 'Cost per direct enquiry', before: '₹2,100', after: '₹1,240', period: '90 days' },
      { metric: 'Saves and sends per reach', before: '2.1%', after: '9.4%', period: '60 days' }
    ],
    testimonial: 'The work gave Vriksh Valley a distinct voice people remember and a direct booking path that actually converts. — Founders, Vriksh Valley',
    lesson: 'In hospitality, atmosphere earns the save; clarity earns the booking.'
  },
  {
    id: 'amata',
    title: 'Amata Jute Tea',
    oneLineResult: '4.1x launch window ROAS for a new botanical D2C tea category.',
    brandType: 'Consumer brands',
    market: 'India & International D2C',
    disciplines: ['Brand strategy', 'Launches', 'Performance ads', 'Social', 'Content'],
    timeline: '6 weeks · Brand & GTM Launch',
    keyNumber: '4.1x ROAS',
    image: 'amata.webp',
    url: 'https://amatajutetea.com',
    theBrand: 'Amata Jute Tea introduced a distinct botanical tea format rooted in Assam and Bengal heritage, selling direct-to-consumer online and in specialty retail.',
    whatWasBroken: 'Customers had never heard of jute tea before. Running standard product ads without category education drove curiosity clicks that never added to cart.',
    whatWeDecided: 'We built the origin story and sensory ritual into the creative first, then sent educated traffic to a focused storefront built around trial packs.',
    whatWeBuilt: [
      { area: 'Strategy', made: 'Category-creation narrative, trial offer architecture, and D2C launch calendar.' },
      { area: 'Content and creative', made: 'Packaging system, tactile key visuals, and short-form origin hooks.' },
      { area: 'Channels and media', made: 'Meta creative testing sprints paired with creator seeding.' },
      { area: 'Pages and tracking', made: 'E-commerce storefront UX, bundle landing flow, and checkout telemetry.' }
    ],
    whatHappened: [
      { metric: 'Launch return on ad spend', before: '1.4x', after: '4.1x', period: '45 days' },
      { metric: 'Trial pack conversion rate', before: '1.6%', after: '4.3%', period: '45 days' },
      { metric: 'Repeat purchase rate', before: '11%', after: '27%', period: '90 days' }
    ],
    testimonial: 'We went from explaining what jute tea is to shipping repeat orders across cities within six weeks. — Team, Amata Jute Tea',
    lesson: 'New categories do not fail on taste; they fail when ads skip the first thirty seconds of context.'
  },
  {
    id: 'vivi',
    title: 'Tales by Vivi',
    oneLineResult: '+185% qualified studio enquiries from flagship web & social.',
    brandType: 'Founders',
    market: 'International · Creative Practice',
    disciplines: ['Brand strategy', 'Social', 'Content', 'Personal brand'],
    timeline: '6 weeks · Identity & Flagship',
    keyNumber: '+185% Leads',
    image: 'vivi.webp',
    url: 'https://talesbyvivi.com',
    theBrand: 'Tales by Vivi is an editorial creative studio whose best work previously lived scattered across Instagram grids and private PDFs.',
    whatWasBroken: 'Prospective clients saw pieces of work in feeds but had no single destination that communicated taste, process, or how to commission a project.',
    whatWeDecided: 'We stopped treating the feed as the portfolio and built an editorial flagship home supported by structured, repeatable storytelling series.',
    whatWeBuilt: [
      { area: 'Strategy', made: 'Positioning and commission tier clarity for creative buyers.' },
      { area: 'Content and creative', made: 'Art-directed identity system and curated project narratives.' },
      { area: 'Channels and media', made: 'Instagram editorial rhythm driving directly to flagship stories.' },
      { area: 'Pages and tracking', made: 'Responsive portfolio build and direct enquiry capture.' }
    ],
    whatHappened: [
      { metric: 'Qualified commission enquiries', before: '7 / mo', after: '20 / mo', period: '60 days' },
      { metric: 'Average project value', before: 'Baseline', after: '+48%', period: '90 days' },
      { metric: 'Profile visits to site clicks', before: '3.2%', after: '11.4%', period: '60 days' }
    ],
    testimonial: 'Having one editorial home changed the calibre of enquiries overnight. — Vivi, Tales by Vivi',
    lesson: 'A social feed builds taste, but a flagship site converts it into higher-value briefs.'
  },
  {
    id: 'ishan',
    title: 'Ishan Mitra',
    oneLineResult: '3.2x inbound speaking & advisory requests in 90 days.',
    brandType: 'Founders',
    market: 'International · Personal Brand',
    disciplines: ['Brand strategy', 'Personal brand', 'Content', 'PR'],
    timeline: '8 weeks · Founder Positioning',
    keyNumber: '3.2x Inbound',
    url: 'https://ishan.vryks.com',
    theBrand: 'Ishan Mitra needed a crisp, memorable digital presence and content cadence that reflected his work without sounding like a templated resume.',
    whatWasBroken: 'Insights were buried in private conversations while his public footprint lacked a clear point of view or destination.',
    whatWeDecided: 'We distilled his perspective into three core pillars, launched a custom editorial portfolio, and paired it with a consistent publishing engine.',
    whatWeBuilt: [
      { area: 'Strategy', made: 'Personal positioning, voice guidelines, and narrative architecture.' },
      { area: 'Content and creative', made: 'Editorial writing cadence and custom visual portfolio.' },
      { area: 'Channels and media', made: 'LinkedIn, X, and speaking/podcast pitch angles.' },
      { area: 'Pages and tracking', made: 'Custom portfolio site and inbound enquiry attribution.' }
    ],
    whatHappened: [
      { metric: 'Inbound advisory & speaking asks', before: '2 / mo', after: '7 / mo', period: '90 days' },
      { metric: 'Non-network post reach', before: '18%', after: '62%', period: '60 days' },
      { metric: 'Branded name searches', before: 'Baseline', after: '+110%', period: '90 days' }
    ],
    testimonial: 'People now arrive on calls already knowing what I stand for before I open a deck. — Ishan Mitra',
    lesson: 'Your name should open the door before your presentation does.'
  },
  {
    id: 'misus',
    title: 'Misus Refactories',
    oneLineResult: '46 qualified B2B pipeline demos booked in first quarter.',
    brandType: 'B2B and tech',
    market: 'International · Industrial & SaaS',
    disciplines: ['Brand strategy', 'Lead generation', 'SEO and AEO', 'Performance ads'],
    timeline: '12 weeks · B2B Pipeline System',
    keyNumber: '46 Demos',
    url: 'https://misus-refactories-psi.vercel.app/',
    theBrand: 'Misus Refactories builds specialized industrial solutions and operational software where buyers evaluate reliability long before talking to sales.',
    whatWasBroken: 'Complex industrial capabilities were explained in dense technical jargon with zero structured outbound or search capture for high-intent procurement teams.',
    whatWeDecided: 'We translated technical depth into plain commercial outcomes, built targeted B2B prospect lists, and structured BOFU search pages.',
    whatWeBuilt: [
      { area: 'Strategy', made: 'Ideal customer profile, procurement trigger research, and messaging.' },
      { area: 'Content and creative', made: 'Sales one-pagers, capability deck, and technical clarity copy.' },
      { area: 'Channels and media', made: 'LinkedIn outreach sequences, cold email, and search intent capture.' },
      { area: 'Pages and tracking', made: 'Enterprise SaaS web build, CRM routing, and meeting attribution.' }
    ],
    whatHappened: [
      { metric: 'Qualified B2B meetings booked', before: '4 / qtr', after: '46 / qtr', period: '90 days' },
      { metric: 'Outreach positive reply rate', before: '1.8%', after: '8.6%', period: '60 days' },
      { metric: 'Demo-to-proposal close rate', before: '19%', after: '34%', period: '90 days' }
    ],
    testimonial: 'Complex industrial workflows finally read clearly to buyers—and our sales calendar reflects it. — Misus Refactories',
    lesson: 'Even in heavy industry, buyers choose the product they understand in the first thirty seconds.'
  }
];

const HOME_COPY = {
  hero: {
    eyebrow: 'Look like a film. Sell like a funnel.',
    headline: 'Your marketing looks busy. Your sales do not.',
    subheadline: 'VRYKS is a creative and media studio. We build the story people remember and the funnel that makes them buy. Then we prove it, in numbers, every single month.',
    btn1: 'Book a Working Session',
    btn2: 'See the work',
    microcopy: '45 minutes. A VRYKS director on every first call. No sales pitch.'
  },
  socialProof: {
    headline: 'Trusted by brands that refuse to settle.',
    logos: ['Realtrip', 'Vriksh Valley', 'Amata Jute Tea', 'Tales by Vivi', 'Misus Refactories', 'Ishan Mitra'],
    testimonials: [
      {
        quote: 'VRYKS connected our positioning, landing experience and paid acquisition into one system instead of three separate briefs.',
        author: 'Leadership Team · Realtrip'
      },
      {
        quote: 'We went from explaining a new category from scratch to 4.1x launch return on ad spend and steady repeat orders.',
        author: 'Founders · Amata Jute Tea'
      },
      {
        quote: 'The work gave our sanctuary a voice people remember and a direct booking path that actually converts.',
        author: 'Founders · Vriksh Valley'
      }
    ],
    resultsStrip: [
      { num: '4.1x ROAS', label: 'D2C botanical category launch window' },
      { num: '-41% CPL', label: 'Direct sanctuary & hospitality bookings' },
      { num: '46 Demos', label: 'Qualified B2B industrial meetings in 90 days' }
    ]
  },
  problem: {
    headline: 'Five suppliers. Five reports. Zero answers.',
    body: 'One agency runs your ads. A freelancer handles content. Someone else built the website. Every report says the month went well. Your sales say otherwise. And nobody can tell you which rupee actually worked.'
  },
  agitation: {
    headline: 'Every month it stays this way, you pay twice.',
    body: 'First for the work nobody can connect to a sale. Then for the month you never get back. Next quarter\'s budget gets planned on reports that cannot tell you what worked, so the same mistakes get funded again. And while you are guessing, someone in your category is testing.'
  },
  solution: {
    headline: 'One studio. One plan. One number we answer for.',
    body: 'VRYKS runs your marketing as one system. The idea, the content, the page and the ad sit with one senior team, built around one number you choose. When it works, we know where to push. When it does not, we know whose problem it is.',
    kicker: 'Ours.',
    methodTitle: 'The film-and-funnel method',
    steps: [
      { num: '01', name: 'Position', copy: 'Find the one thing you should be remembered for. Everything else gets built on it.' },
      { num: '02', name: 'Film', copy: 'Make the work people stop for. Ideas, content series and ads worth saving and sending.' },
      { num: '03', name: 'Funnel', copy: 'Build the road from attention to sale. Offers, landing pages, search, retargeting and follow-up.' },
      { num: '04', name: 'Proof', copy: 'Read the rates every month. Keep what is working. Kill what is not. Report both.' }
    ],
    closingLine: 'The film makes them remember. The funnel makes them buy. Most brands only build one.'
  },
  benefits: {
    headline: 'What changes when one studio owns the number.',
    items: [
      { title: 'One team. Zero hand-offs.', copy: 'Strategy, content, ads and reporting stay with the same senior people. Nothing gets lost between suppliers.' },
      { title: 'A target before the first post.', copy: 'We agree what success looks like before we start. You will know if it worked, not just that it happened.' },
      { title: 'Rates, not vanity totals.', copy: 'Cost per lead, conversion, return on ad spend. A million views cannot hide a bad month here.' },
      { title: 'Creative that is tested, not guessed.', copy: 'Every campaign goes live with variations. The budget follows whatever sells.' },
      { title: 'Content people come back for.', copy: 'Named, numbered series that build an audience, not a feed full of one-offs.' },
      { title: 'Film, design and tech under one roof.', copy: 'Brand films, product shoots, websites and landing pages, made in the same studio by people who sat in the planning meeting.' },
      { title: 'Every claim checked.', copy: 'Every stat and fact in your content is sourced before it goes live. Your brand never gets caught out in the comments.' },
      { title: 'Your accounts. Your data.', copy: 'Ad accounts, analytics and audiences stay in your name. Always.' }
    ]
  },
  rates: {
    subheadline: 'We report rates, not totals.',
    body: 'A million views can hide a bad month. Rates cannot. Every report shows these, against last month and the target we set together.',
    rows: [
      { metric: 'Cost per lead', question: 'What does one real enquiry cost?' },
      { metric: 'Conversion rate', question: 'How many visitors became buyers?' },
      { metric: 'Return on ad spend', question: 'What came back for every rupee, dirham or dollar in ads?' },
      { metric: 'Branded search', question: 'Are more people searching for you by name?' },
      { metric: 'Saves and sends per reach', question: 'Is the content worth keeping and passing on?' },
      { metric: 'Traffic from search and AI answers', question: 'Are people finding you without you paying for it?' }
    ],
    closingLine: 'We do not report hours. We report results.'
  },
  cpl: {
    headline: 'What does one enquiry really cost you?',
    spendLabel: 'Monthly marketing spend (₹ or $)',
    enquiriesLabel: 'Real enquiries last month',
    buttonLabel: 'Work it out',
    zeroResult: 'No enquiries means every rupee went to attention, not demand. That is fixable. Let us talk.',
    ctaLabel: 'Book a Working Session'
  },
  whyUs: {
    headline: 'Why founders pick a studio over the usual setup.',
    table: [
      { row: 'Who you talk to', agency: 'An account manager', freelance: 'Several people, one at a time', vryks: 'The senior people doing the work' },
      { row: 'Who answers for the number', agency: 'Often nobody', freelance: 'Nobody', vryks: 'One team, against one agreed target' },
      { row: 'What the report shows', agency: 'Reach, impressions, likes', freelance: 'Whatever each person tracks', vryks: 'Rates, every month, with what we are changing' },
      { row: 'Creative and media', agency: 'Often separate teams', freelance: 'Separate people', vryks: 'Planned together, tested together' },
      { row: 'Films, design and websites', agency: 'Outsourced, or extra', freelance: 'Another hire', vryks: 'Made in the same studio' }
    ],
    pillars: [
      { title: 'A director on every first call.', copy: 'The people who shape your strategy hear your problem first-hand. No sales team in between.' },
      { title: 'Foundations, not campaigns.', copy: 'A campaign ends. A clear position, a voice and a working system keep paying, and give every campaign after them something to stand on.' },
      { title: 'We do not do price wars.', copy: 'We compete on outcome. If we cannot move your number, we will tell you before you spend a rupee.' }
    ],
    sayNoTitle: 'We say no.',
    sayNo: [
      'Gambling and adult content. At any budget.',
      'Guaranteed followers, rankings or revenue. Nobody honest can promise those.',
      'A product problem dressed up as a marketing brief. We will tell you, and that conversation is free.',
      'Free pitches against five other agencies.',
      'Health, medical or money claims nobody can back up.'
    ],
    sayNoClosing: 'Saying no early is how we keep our yes worth something.'
  },
  cta: {
    headline: 'Bring the number you cannot explain.',
    body: '45 minutes with a VRYKS director. Bring your numbers and the question that keeps bothering you. We will arrive having studied your brand, your competitors and everywhere you show up online. If we are not the right studio for you, we will say so on the call.',
    btn1: 'Book a Working Session',
    secondaryLine: 'Not ready to talk? Get the free Brand Audit. We will show you where your brand is losing people, in writing.',
    btn2: 'Get the free Brand Audit'
  }
};

const SERVICES_DATA = [
  {
    id: 'brand-strategy',
    num: '01',
    name: 'Brand strategy and positioning',
    shortDesc: 'Decide what you stand for before a rupee goes on ads.',
    headline: 'Decide what the brand means before a rupee goes on ads.',
    includes: 'Brand and competitor audits · market and audience research · positioning · messaging architecture · offer strategy',
    bestFor: 'New brands, rebrands, and brands moving into a new market',
    measure: 'Branded search, conversion on key pages, close rate on sales calls'
  },
  {
    id: 'go-to-market',
    num: '02',
    name: 'Go-to-market planning',
    shortDesc: 'Launch plans for new products, new cities and new countries.',
    headline: 'A launch plan with dates, channels, budgets and the number that says it worked.',
    includes: 'Go-to-market plan · funnel strategy · channel mix and budget split · launch calendar · market-entry plans for India and abroad',
    bestFor: 'Product launches, new cities, international brands coming to India, Indian brands going global',
    measure: 'Leads and sales in the launch window against target, cost per acquisition'
  },
  {
    id: 'performance-marketing',
    num: '03',
    name: 'Performance marketing',
    shortDesc: 'Meta, Google and LinkedIn ads with creative tested, not guessed.',
    headline: 'Ads that earn their budget, or lose it.',
    includes: 'Account audits and setup · campaign strategy · ad creative and copy · creative testing · landing pages · retargeting · ongoing optimisation · monthly reporting',
    bestFor: 'Brands with a product people already buy, ready to find more of those people',
    measure: 'Return on ad spend, cost per lead, cost per acquisition, conversion rate',
    note: 'Your ad spend is billed by the platforms to your own accounts, separate from our fee.'
  },
  {
    id: 'social-media',
    num: '04',
    name: 'Social media management',
    shortDesc: 'Named series, platform by platform, made to be saved and sent.',
    headline: 'Your feed is a storefront. We make it sell.',
    includes: 'Platform strategy for Instagram, LinkedIn, YouTube, X, Facebook and Pinterest · named content series · content calendar · design and editing · captions · community management · monthly analytics',
    bestFor: 'Brands whose feed should be doing more than filling a grid',
    measure: 'Saves and sends per reach, reach beyond followers, profile visits to follows, leads from DMs',
    note: 'Scoped and priced per platform.'
  },
  {
    id: 'content-youtube',
    num: '05',
    name: 'Content and YouTube',
    shortDesc: 'Reels, carousels and long-form video, on a system that never runs dry.',
    headline: 'Show up every week without the quality slipping.',
    includes: 'Content strategy · reels and short video · carousels · YouTube channel management, from strategy and titles to thumbnails and uploads · newsletters · behind-the-scenes and founder content · one idea repurposed across platforms',
    bestFor: 'Brands that need a steady stream of content people actually finish',
    measure: 'Watch time and retention, saves, subscribers, leads from content'
  },
  {
    id: 'seo-aeo-geo',
    num: '06',
    name: 'SEO · AEO · GEO',
    shortDesc: 'Found on Google. Quoted by ChatGPT, Perplexity and Google AI answers.',
    headline: 'Found on Google. Quoted by AI.',
    body: 'SEO gets your pages ranked in search results. AEO and GEO get your brand cited inside AI answers from Google AI Overviews, ChatGPT search, Perplexity, Gemini and Copilot.',
    includes: 'Technical and content audits · keyword and question research · service and landing page optimisation · content briefs and articles · schema markup · local SEO and Google Business Profile · AI answer tracking',
    bestFor: 'Any brand whose buyers search before they buy, which is nearly every brand',
    measure: 'Organic traffic, rankings on buying-intent searches, leads from search, citations in AI answers'
  },
  {
    id: 'public-relations',
    num: '07',
    name: 'Public relations',
    shortDesc: 'Stories journalists can use, and a founder ready to tell them.',
    headline: 'Stories journalists can use, and a founder ready to tell them.',
    includes: 'PR strategy · story angles and press releases · media lists and pitching · founder interviews and opinion pieces · launch PR · award entries',
    bestFor: 'Launches, funding news, founders with a point of view, brands entering a new market',
    measure: 'Coverage in the publications we targeted together, branded search and referral traffic after coverage',
    note: 'Nobody can promise a placement. We promise the story, the pitch and the follow-up.'
  },
  {
    id: 'personal-branding',
    num: '08',
    name: 'Personal branding',
    shortDesc: 'Founders, CXOs and creators, built into names people quote.',
    headline: 'Your name should open doors before your deck does.',
    includes: 'Positioning for the person · LinkedIn and Instagram strategy · ghostwritten posts and scripts · profile and bio rewrites · podcast and speaking pitches · a comment and community plan',
    bestFor: 'Founders, CXOs and creators whose name should carry the company',
    measure: 'Reach beyond your network, profile views, inbound messages, invitations to speak'
  },
  {
    id: 'lead-generation',
    num: '09',
    name: 'Lead generation and sales enablement',
    shortDesc: 'Prospect lists, outreach, CRM and pitch material that closes.',
    headline: 'A pipeline that does not wait for referrals.',
    includes: 'Ideal customer profile · prospect lists and buying-trigger research · cold email and LinkedIn outreach sequences · CRM setup and automation · pitch decks, proposals and one-pagers · retention and repeat-purchase flows',
    bestFor: 'B2B firms, consultancies and premium brands that sell through conversations',
    measure: 'Reply rate, meetings booked, pipeline value, close rate'
  }
];

const STUDIO_NOTES_DATA = {
  headline: 'Brands we did not work on. Lessons we would charge for.',
  subheadline: 'Famous brand moves, taken apart the way we would brief our own team. Not client work. Every fact checked against the brand\'s own sources.',
  series: ['Frame by Frame', 'Would It Work Today?', 'Failed Rebrand File'],
  items: [
    {
      id: 'bark',
      brand: 'BARK',
      series: 'Frame by Frame',
      headline: 'BARK put shelter dogs in its Black Friday sale.',
      body: 'Forty dogs, each named after a Black Friday buy, each priced at $0. BARK covered adoption fees up to $575 a dog for the first 50 adoptions. Its latest annual report shows advertising and marketing spend down 29.3% on the year before.',
      stealThis: 'When the media budget shrinks, the idea has to do the media\'s job.'
    },
    {
      id: 'docker',
      brand: 'Docker',
      series: 'Failed Rebrand File',
      headline: 'Docker kept its whale and changed the story.',
      body: 'On 19 November 2026, Docker launched a new brand for its next chapter: security for AI agents. Moby the whale stayed, redrawn. Three words in Docker\'s own post did the explaining: "Agents are actors."',
      stealThis: 'Keep the core. Evolve the expression.'
    },
    {
      id: 'cadbury',
      brand: 'Cadbury',
      series: 'Would It Work Today?',
      headline: 'Cadbury replayed its cricket ad with the roles reversed.',
      body: 'In the 1990s film, a girl dances onto the pitch for her boyfriend\'s innings. In 2021, Ogilvy India and Cadbury remade it scene by scene: she scores the winning run, and he runs on to dance. It closed on #GoodLuckGirls.',
      stealThis: 'Your team gets tired of your best ad long before your audience does.'
    },
    {
      id: 'spotify',
      brand: 'Spotify',
      series: 'Frame by Frame',
      headline: 'Spotify matched strangers by taste and hid their names.',
      body: 'Audio Twin, part of Wrapped 2026, pairs you with a listener in another country who shares your taste. You see their city, age and star sign. You cannot message them. Some users called the twins fake. Spotify confirmed they are real listeners.',
      stealThis: 'The detail you hold back can become the story.'
    }
  ]
};

const HOW_WE_WORK_DATA = {
  headline: 'From the first call to the monthly number.',
  subheadline: 'Five steps. No black boxes.',
  steps: [
    { num: '01', title: 'The Working Session', copy: '45 minutes with a VRYKS director. We come having studied your brand, your competitors and everywhere you show up online. You bring the goal and the numbers. If we are not the right fit, we will say so on the call.' },
    { num: '02', title: 'The brief and the plan', copy: 'We do not take briefs. We build them with you. The plan names the target number, the channels, the budget split and what we will stop doing. Everything we make traces back to it.' },
    { num: '03', title: 'The build', copy: 'Strategy, creative and media work in parallel on one plan. You talk to the people doing the work, not a coordinator passing messages.' },
    { num: '04', title: 'Launch and learn', copy: 'We read early results fast and change what is not working before it costs you a month.' },
    { num: '05', title: 'Report and compound', copy: 'A monthly report in rates, with what we are changing and why. A strategy review every quarter. The plan gets sharper as the evidence comes in.' }
  ],
  whatWeNeed: [
    'Access to your ad accounts, analytics and social accounts. They stay in your name.',
    'One decision-maker on the calls that matter.',
    'Honest numbers, including the bad ones.'
  ],
  modelsHeadline: 'Three ways to work with us.',
  models: [
    {
      name: 'Creative Breakthrough',
      line: 'One brief. One team. One outcome.',
      body: 'A launch, a market entry, a rebrand or a campaign, on a fixed scope.',
      bullets: ['Fixed scope and agreed timeline', 'Milestone-based delivery', 'Direct access to your creative lead', 'Full IP transfer on completion'],
      bestFor: 'Launches · market entries · rebrands · campaigns'
    },
    {
      name: 'Studio Membership',
      line: 'Your marketing team, every month.',
      body: 'Strategy, content, social and ads on a monthly scope, with a team that already knows your brand.',
      bullets: ['A dedicated team', 'Monthly scope that flexes with your plan', 'Monthly report and quarterly strategy review', 'Priority turnaround'],
      bestFor: 'Ongoing marketing · content and social · always-on ads'
    },
    {
      name: 'Creative Residency',
      line: 'VRYKS inside your company.',
      body: 'Dedicated people for strategy, content, ads and technology, working to your annual plan.',
      bullets: ['Executive-level involvement', 'A team embedded in yours', 'An annual marketing roadmap', 'A custom reporting cadence'],
      bestFor: 'Large brands · full marketing overhauls · long-term partnerships'
    }
  ],
  pricingHeadline: 'Why there is no price list.',
  pricingBody: 'A launch in one city and an always-on plan across three markets are different jobs. We would rather price the job you have than sell you a package you do not need. After the Working Session, you get a written scope and price before anything starts.',
  ctaHeadline: 'Not sure which model fits?',
  ctaBody: 'That is part of the Working Session.'
};

const ABOUT_DATA = {
  headline: 'The marketing team that can also shoot the film.',
  subheadline: 'VRYKS Marketing is the marketing practice of VRYKS, a creative and media studio. When your plan needs a brand film, a new website or a product shoot, it gets made in the same studio, by people who were in the planning meeting.',
  beliefs: [
    { title: 'Foundations, not campaigns.', copy: 'A campaign ends. A position, a voice and a system keep paying. We build those first, so every campaign has something to stand on.' },
    { title: 'One number, agreed up front.', copy: 'Before anything is made, we agree the number that says it worked. Then we report against it every month, including the months it does not move.' },
    { title: 'Distinct beats pretty.', copy: 'Pretty is easy to buy and easy to forget. We would rather make something people recognise from across the room.' }
  ],
  studioHeadline: 'Three directors. Four pillars. One studio.',
  directors: [
    { name: 'Narrative & Strategy', desc: 'How the brand speaks, sells and is remembered.' },
    { name: 'Vision & Form', desc: 'What the work looks like, decided before anyone opens a file.' },
    { name: 'Stack & Framework', desc: 'The technology underneath: sites, tracking and the tools that make the numbers trustworthy.' }
  ],
  pillars: ['Design', 'Technology', 'Marketing', 'Production'],
  whereHeadline: 'Est. India. Operating globally.',
  whereBody: 'From Kolkata, we work with brands across India, the Middle East, the UK and Europe, the Americas and Asia-Pacific.',
  ctaHeadline: 'Let us build something that outlasts the brief.'
};

const FAQ_DATA = [
  {
    q: 'What does VRYKS Marketing do?',
    a: 'VRYKS Marketing plans and runs marketing for founders and brands: positioning, launches, paid ads, social, content and YouTube, SEO and AEO, PR, personal branding and lead generation. One team owns the plan and reports every month against one agreed number.',
    home: false
  },
  {
    q: 'Are you an agency?',
    a: 'No. VRYKS is a creative and media studio. Strategy, film, design and technology sit under one roof, so the people who plan your marketing can also make the film, design the brand and build the website.',
    home: false
  },
  {
    q: 'Do you guarantee results?',
    a: 'No, and be wary of anyone who does. We guarantee what we control: a clear plan, the work delivered as agreed, honest numbers every month, and fast changes when something is not working.',
    home: true
  },
  {
    q: 'How much does it cost?',
    a: 'There is no price list, because no two jobs are the same. After the Working Session, you get a written scope and price. Ad spend is separate and billed by the platforms to your own accounts.',
    home: true
  },
  {
    q: 'Who will I actually work with?',
    a: 'A VRYKS director takes every first call. After that, you work directly with the senior people doing your strategy and creative. Not a coordinator passing messages.',
    home: true
  },
  {
    q: 'Do you work with brands outside India?',
    a: 'Yes. We take briefs from the Middle East, the UK and Europe, the Americas and Asia-Pacific, as well as India.',
    home: true
  },
  {
    q: 'How fast will we see results?',
    a: 'Paid ads show early signals fastest. Social, SEO and brand take longer, and compound. Your plan sets out what to expect and when, in writing.',
    home: false
  },
  {
    q: 'Who owns the ad accounts, content and data?',
    a: 'You do. Ad accounts, analytics and social accounts stay in your name. We work inside them with the access you give us.',
    home: false
  },
  {
    q: 'What happens in the Working Session?',
    a: '45 minutes. We ask about your goal, your numbers and your customers, and share what we found while preparing. You leave knowing what to do first, whether or not you work with us.',
    home: false
  },
  {
    q: 'What is in the free Brand Audit?',
    a: 'A written read of your brand and everywhere it shows up online: where you are losing people, and what to fix first. No obligation.',
    home: true
  },
  {
    q: 'Which industries do you work with?',
    a: 'Every industry, at every stage, from an idea to the market leader. The only exceptions are gambling and adult content.',
    home: false
  },
  {
    q: 'Can you also write the copy and make the films?',
    a: 'Yes. VRYKS Copy writes the words, and the VRYKS studio handles production, design and technology. One brief covers all of it.',
    home: false
  }
];

const START_DATA = {
  headline: 'Bring the number you cannot explain.',
  subheadline: '45 minutes with a VRYKS director. No deck. No sales script. A working conversation about your goal, your numbers and what it would take to move them.',
  whatHappens: [
    { title: 'Before the call', copy: 'We study your brand, your competitors and everywhere you show up online. We arrive informed, not cold.' },
    { title: 'On the call', copy: 'We ask the hard questions. You think out loud. Together we decide whether this is worth building. If we are not the right fit, we will say so.' },
    { title: 'After the call', copy: 'If it is a fit, you get a written scope and price. No surprises.' }
  ],
  whatToBring: [
    'Your website and social handles',
    'Your last three months of numbers, if you have them',
    'A brand you admire, and why',
    'Your most important goal for the next 12 months',
    'A rough sense of budget and timing'
  ],
  whatToBringLine: 'No slides needed.',
  formHeadline: 'Tell us where you are.',
  markets: ['India', 'Middle East', 'UK and Europe', 'The Americas', 'Asia-Pacific', 'Several'],
  stages: ['An idea', 'Finding its feet', 'Growing fast', 'Market leader'],
  needs: ['Brand', 'Launch', 'Performance ads', 'Social', 'Content', 'SEO and AEO', 'PR', 'Personal brand', 'Leads', 'Not sure yet'],
  budgets: [
    '₹50,000 – ₹1,00,000 / mo',
    '₹1,00,000 – ₹2,50,000 / mo',
    '₹2,50,000 – ₹5,00,000 / mo',
    '₹5,00,000+ / mo',
    'Project scope (₹1,50,000+)',
    'Prefer to discuss'
  ],
  submitLabel: 'Request my session',
  confirmation: 'Got it. We will reply within 24 hours with times for your session.',
  errEmail: 'We need a work email to send the invite.',
  errBrand: 'Tell us the brand, so we can prepare.',
  auditAlternative: {
    headline: 'Not ready for a call?',
    body: 'Get the free Brand Audit. We will study your brand and everywhere it shows up online, and send you a written read of where you are losing people. No obligation.',
    button: 'Get the free Brand Audit',
    confirmation: 'Brand Audit requested. We will send your written review within 24 hours.'
  }
};

const PAGE_404 = {
  headline: 'This page did not convert.',
  body: 'The rest of the site might.',
  button: 'Back to home'
};

const SAFARI_AGENCY_TABS = [
  {
    id: 'marketing',
    title: 'VRYKS Marketing',
    url: 'vryks.marketing',
    kind: 'marketing'
  },
  {
    id: 'studio',
    title: 'VRYKS Studio — vryks.com',
    url: 'vryks.com',
    href: 'https://vryks.com',
    eyebrow: 'The Whole Studio · Est. India. Operating globally.',
    headline: 'Design. Technology. Marketing. Production. One studio.',
    body: 'VRYKS is an independent creative and media studio based in Kolkata. When a brand needs strategy, identity, a custom site, a brand film, and performance media, it is built under one roof by people who sit in the same planning meeting.',
    pillars: [
      { title: 'Design', copy: 'Visual identity systems, packaging, typography, and flagship digital design built to be recognised from across the room.' },
      { title: 'Technology', copy: 'Custom interactive websites, SaaS interfaces, conversion landing pages, and clean analytics and tracking infrastructure.' },
      { title: 'Marketing', copy: 'Positioning, go-to-market planning, paid acquisition, organic social, SEO/AEO/GEO, PR, and B2B pipeline systems.' },
      { title: 'Production', copy: 'Brand films, commercial shoots, founder video, and high-retention short-form and YouTube production.' }
    ],
    links: [
      { label: 'Explore VRYKS Marketing', tab: 'marketing' },
      { label: 'Visit vryks.com', external: 'https://vryks.com' }
    ]
  },
  {
    id: 'copy',
    title: 'VRYKS Copy — scripting.vryks.com',
    url: 'scripting.vryks.com',
    href: 'https://scripting.vryks.com',
    eyebrow: 'Sister Practice · Brand Voice & Scripting',
    headline: 'Need the words? VRYKS Copy writes them.',
    body: 'VRYKS Copy is the dedicated writing, narrative, and scripting practice inside VRYKS—crafting brand messaging, film scripts, founder voice, landing page copy, and editorial systems that convert without sounding templated.',
    pillars: [
      { title: 'Messaging & Brand Voice', copy: 'Positioning documents, verbal identity, taglines, and page-by-page website copy built around buyer objections.' },
      { title: 'Film & Video Scripts', copy: 'Commercial brand film scripts, short-form reel hooks, YouTube narrative arcs, and founder talking-head scripts.' },
      { title: 'Campaign & Ad Copy', copy: 'Direct-response headlines, landing page message matching, email sequences, and B2B outreach copy.' }
    ],
    links: [
      { label: 'Visit scripting.vryks.com', external: 'https://scripting.vryks.com' },
      { label: 'Book a Working Session', route: 'site/start' }
    ]
  },
  {
    id: 'design',
    title: 'Design & Art Direction — VRYKS',
    url: 'vryks.com/design',
    href: 'https://vryks.com',
    eyebrow: 'Vision & Form · Design Practice',
    headline: 'Distinct beats pretty.',
    body: 'Pretty is easy to buy and easy to forget. Our Design & Art Direction pillar decides what the work looks like before anyone opens a file—shaping identity systems, packaging, editorial layouts, and campaign key visuals.',
    pillars: [
      { title: 'Brand Identity Systems', copy: 'Marks, typography systems, colour direction, and practical design rules built to travel across film, print, and screen.' },
      { title: 'Art Direction & Packaging', copy: 'Tactile product packaging, campaign visual worlds, and frame-by-frame direction for shoots and reels.' },
      { title: 'Editorial Web Craft', copy: 'Flagship websites and campaign pages where typography, hierarchy, and speed serve the commercial goal.' }
    ],
    links: [
      { label: 'See Design Case Studies', route: 'site/work' },
      { label: 'Visit vryks.com', external: 'https://vryks.com' }
    ]
  },
  {
    id: 'tech',
    title: 'Website & Technology — VRYKS',
    url: 'vryks.com/technology',
    href: 'https://vryks.com',
    eyebrow: 'Stack & Framework · Engineering Practice',
    headline: 'Websites, product UI, and tracking you can trust.',
    body: 'Our Technology pillar builds fast custom websites, SaaS products, conversion landing pages, CRM automations, and server-side analytics so every marketing rupee is tied to verifiable data.',
    pillars: [
      { title: 'Flagship Sites & Landing Pages', copy: 'High-speed web engineering tailored to ad promises, search intent, and zero-friction enquiry capture.' },
      { title: 'SaaS & Product Interfaces', copy: 'Clean operational UX and full-stack builds for software products and consumer booking platforms.' },
      { title: 'Attribution & Analytics', copy: 'Clean event hygiene, GA4, CAPI deduplication, schema markup, and CRM pipeline wiring.' }
    ],
    links: [
      { label: 'View Tech Cases', route: 'site/work' },
      { label: 'Visit vryks.com', external: 'https://vryks.com' }
    ]
  },
  {
    id: 'production',
    title: 'Film & Production — VRYKS',
    url: 'vryks.com/production',
    href: 'https://vryks.com',
    eyebrow: 'Production Practice · Cinema & Short-Form',
    headline: 'The marketing team that can also shoot the film.',
    body: 'When your marketing plan needs a flagship brand film, a product shoot, or a repeatable short-form video engine, it gets produced inside the same studio by the team that built the strategy.',
    pillars: [
      { title: 'Brand Films & Commercials', copy: 'Concept, scripting, cinematography, and post-production designed to be remembered and shared.' },
      { title: 'Product & Hospitality Shoots', copy: 'Editorial photography and motion built for landing pages, packaging, and paid social testing.' },
      { title: 'Reels & YouTube Systems', copy: 'Named, numbered video series—filmed, edited, and fact-checked on a weekly publishing cadence.' }
    ],
    links: [
      { label: 'Read Case 00 (Reels & Film)', route: 'site/case-00' },
      { label: 'Visit vryks.com', external: 'https://vryks.com' }
    ]
  }
];

