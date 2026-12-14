export type ReferenceService = {
  slug: string;
  title: string;
  symbol: string;
  summary: string;
  description: string;
  includes: { title: string; description: string }[];
  process: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
};

export const referenceServices: ReferenceService[] = [
  {
    slug: 'pr-services',
    title: 'PR Services',
    symbol: '◉',
    summary: 'Build a story worth sharing, then bring it to the conversations that matter.',
    description: 'From media relations and entertainment publicity to executive positioning, we help organizations earn attention with a clear, consistent point of view.',
    includes: [
      { title: 'Media relations', description: 'Press office support, story development, journalist outreach, interviews and coverage reviews.' },
      { title: 'Film & entertainment publicity', description: 'Release communications, talent interviews, event moments and campaign planning.' },
      { title: 'Executive & personal profiles', description: 'Positioning, speaking opportunities and communications for founders and public figures.' },
      { title: 'Corporate communications', description: 'Reputation programmes and leadership narratives aligned to business priorities.' },
      { title: 'Issues & crisis readiness', description: 'Response planning, message preparation and support when the unexpected happens.' },
      { title: 'Events & speaking', description: 'Press events, panels and speaking platforms designed around the audience.' },
    ],
    process: [
      { title: 'Find the story', description: 'Clarify the point of view, audience and messages that need to stay consistent.' },
      { title: 'Map the room', description: 'Identify the publications, people and communities already shaping the conversation.' },
      { title: 'Make the introduction', description: 'Prepare targeted pitches, interviews and moments around meaningful milestones.' },
      { title: 'Learn what landed', description: 'Review quality of coverage and message pull-through, then refine the next move.' },
    ],
    faqs: [
      { question: 'What kinds of PR can you support?', answer: 'Engagements can include media relations, entertainment publicity, executive positioning, corporate communications, issues planning and event publicity.' },
      { question: 'Can you guarantee press coverage?', answer: 'Editorial decisions are independent. We focus on a strong narrative, relevant outreach and clear reporting on what was achieved.' },
      { question: 'Can PR work alongside video campaigns?', answer: 'Yes. We can align earned media, launch films, social content and spokespeople around one shared story.' },
    ],
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    symbol: '↗',
    summary: 'Connect the channels, creative and measurement behind measurable growth.',
    description: 'Plan digital activity around the outcomes your business needs. We bring websites, search, social and paid campaigns together under one practical go-to-market direction.',
    includes: [
      { title: 'Web & landing experiences', description: 'Campaign pages and websites designed to guide visitors toward a useful next step.' },
      { title: 'Search engine optimization', description: 'Technical foundations and useful content built around the questions your customers ask.' },
      { title: 'Social media', description: 'Platform-aware content planning and community activity with a distinct brand voice.' },
      { title: 'Paid media & campaigns', description: 'Search and social campaigns structured around clear audiences, creative tests and outcomes.' },
      { title: 'Go-to-market planning', description: 'Positioning, channel choices, launch timing and measurement agreed before activation.' },
      { title: 'Analytics & reporting', description: 'Readable performance reviews that connect channel activity to business priorities.' },
    ],
    process: [
      { title: 'Agree on success', description: 'Define the audience, desired action and measures that will guide the work.' },
      { title: 'Find the opportunity', description: 'Review your current channels, customer journey and where momentum is being lost.' },
      { title: 'Launch & learn', description: 'Build, test and refine campaigns with creative and channel teams working together.' },
      { title: 'Report honestly', description: 'Review performance against the original goals and recommend what to change next.' },
    ],
    faqs: [
      { question: 'Can I choose just one channel?', answer: 'Yes. You can start with one channel or ask us to coordinate a broader campaign across web, search, social and paid media.' },
      { question: 'How soon will we see results?', answer: 'Timing depends on the channel, audience and starting point. Paid tests can produce early signals; organic search and brand activity need time to compound.' },
      { question: 'How do you report campaign performance?', answer: 'We agree on meaningful targets at the start and review performance, learning and recommended adjustments on a regular schedule.' },
    ],
  },
  {
    slug: 'branding-services',
    title: 'Branding Services',
    symbol: '✳',
    summary: 'Define what your brand means before deciding how it looks and sounds.',
    description: 'Build a distinctive foundation for the brand: clear positioning, useful messaging and a visual identity your team can use consistently across the moments that matter.',
    includes: [
      { title: 'Brand strategy & positioning', description: 'Clarify your audience, promise, differentiation and the reasons customers should believe it.' },
      { title: 'Naming & messaging', description: 'Explore names, voice and message frameworks that help teams communicate with clarity.' },
      { title: 'Visual identity', description: 'Create a considered identity system across logo, typography, colour, imagery and layout.' },
      { title: 'Campaign creative', description: 'Translate the brand idea into adaptable concepts for campaigns, content and launches.' },
      { title: 'Packaging & collateral', description: 'Extend your identity across sales materials, packaging, presentations and physical spaces.' },
      { title: 'Brand review & evolution', description: 'Find opportunities to strengthen an existing identity while protecting what already works.' },
    ],
    process: [
      { title: 'Listen closely', description: 'Understand the business, customer perspective, category and internal ambitions.' },
      { title: 'Define the foundation', description: 'Align on positioning, personality and messages before visual exploration begins.' },
      { title: 'Create & test', description: 'Develop identity directions and try them against real brand touchpoints.' },
      { title: 'Equip the team', description: 'Deliver practical guidelines and rollout materials to support consistent use.' },
    ],
    faqs: [
      { question: 'Can we work on one part of our brand?', answer: 'Yes. We can support a focused identity, message framework, naming project, campaign concept or a broader brand programme.' },
      { question: 'Can you refresh an existing brand?', answer: 'Absolutely. We can identify the strengths worth keeping and the parts that need a clearer or more current expression.' },
      { question: 'What do we receive at the end?', answer: 'Deliverables are shaped to the brief and may include positioning, identity assets, campaign creative and working guidelines.' },
    ],
  },
  {
    slug: 'it-solutions',
    title: 'IT Solutions',
    symbol: '⌘',
    summary: 'Turn operational friction and promising ideas into useful software.',
    description: 'We start with the business problem, then shape the right technical response — from a focused internal tool to an integrated customer experience or an AI-enabled workflow.',
    includes: [
      { title: 'Web & mobile applications', description: 'Customer portals, internal applications and mobile experiences designed around real workflows.' },
      { title: 'Process automation', description: 'Reduce repetitive handoffs across approvals, documents, reporting and everyday operations.' },
      { title: 'Workflow & system integration', description: 'Connect business tools so teams can work with information across systems more smoothly.' },
      { title: 'Cloud & API engineering', description: 'Plan cloud infrastructure, integrations and APIs to support reliable product delivery.' },
      { title: 'AI-enabled internal tools', description: 'Explore assistants and document workflows grounded in your needs and existing data.' },
      { title: 'Technical advisory', description: 'Assess build, buy or configure options before committing to a larger engineering effort.' },
    ],
    process: [
      { title: 'Understand the friction', description: 'Map how the process works today and agree on the business outcome to improve.' },
      { title: 'Scope a first release', description: 'Focus on the smallest useful solution that can validate the approach.' },
      { title: 'Build with feedback', description: 'Develop and test in short cycles with the people who will use the software.' },
      { title: 'Launch & support', description: 'Prepare a dependable release, handover and sensible next steps for improvement.' },
    ],
    faqs: [
      { question: 'Do you only build custom software?', answer: 'No. We consider existing products and configuration first when they fit the need, and recommend custom development when it adds real value.' },
      { question: 'Can you connect our existing systems?', answer: 'Yes. Integration planning can cover APIs, workflow tools, customer platforms and other systems already used by your team.' },
      { question: 'Who owns the code and data?', answer: 'Ownership, hosting and handover expectations are agreed in the project scope so your organization can plan for ongoing stewardship.' },
    ],
  },
  {
    slug: 'saas-applications',
    title: 'SaaS Applications',
    symbol: '◈',
    summary: 'Build subscription products with a customer journey and launch plan in mind.',
    description: 'Create a software-as-a-service product designed for customers and the team supporting it. Product experience, operations and distribution are considered together from the start.',
    includes: [
      { title: 'Multi-tenant foundations', description: 'Plan the product architecture, account boundaries and roles around your customer model.' },
      { title: 'Subscriptions & plans', description: 'Shape plan structures, trials, billing journeys and payment-provider integrations.' },
      { title: 'Admin & analytics', description: 'Provide useful operational tools and product insights for your team and customers.' },
      { title: 'Onboarding & activation', description: 'Help new customers reach a meaningful first result through clear setup flows.' },
      { title: 'Integrations & APIs', description: 'Connect the product with the tools and workflows customers already rely on.' },
      { title: 'Reliability & ongoing care', description: 'Plan monitoring, backups, performance and support as product usage grows.' },
    ],
    process: [
      { title: 'Validate the opportunity', description: 'Understand the customer problem, market context and first valuable product promise.' },
      { title: 'Shape the MVP', description: 'Prioritize the essential product experience, onboarding and commercial model.' },
      { title: 'Build for real use', description: 'Develop the product in reviewable increments and test core journeys with users.' },
      { title: 'Launch & evolve', description: 'Coordinate distribution, measure usage and let customer learning inform the roadmap.' },
    ],
    faqs: [
      { question: 'Can you help take an early SaaS idea to MVP?', answer: 'Yes. Discovery can turn an early concept into a more focused product scope, prototype and delivery plan.' },
      { question: 'Can marketing be part of the product engagement?', answer: 'Yes. Positioning, launch content and acquisition experiments can be planned alongside the product build.' },
      { question: 'Can you improve an existing SaaS product?', answer: 'We can review the current experience and technical foundations, then scope improvements to onboarding, performance or product capabilities.' },
    ],
  },
  {
    slug: 'product-development',
    title: 'Product Development',
    symbol: '✺',
    summary: 'Bring product discovery, design, engineering and launch into one plan.',
    description: 'Move from an opportunity to a product people can use. A cross-functional process connects customer learning, thoughtful design, reliable engineering and a plan for what comes after release.',
    includes: [
      { title: 'Discovery & product strategy', description: 'Clarify the customer, the problem, product direction and the measures of a useful first release.' },
      { title: 'UX research & wireframes', description: 'Explore user needs and validate core journeys before investing in detailed implementation.' },
      { title: 'UI & design systems', description: 'Design intuitive interfaces and reusable patterns that support consistency as the product grows.' },
      { title: 'Engineering & quality', description: 'Build web, mobile and backend capabilities with testing and ongoing review.' },
      { title: 'Launch & go-to-market', description: 'Prepare positioning, launch communications and early adoption activities alongside delivery.' },
      { title: 'Roadmap & iteration', description: 'Use feedback and product signals to prioritize what to improve or build next.' },
    ],
    process: [
      { title: 'Discover', description: 'Research the opportunity and agree on the audience, problem and first release.' },
      { title: 'Design', description: 'Prototype the key journeys and validate the experience before development.' },
      { title: 'Build', description: 'Deliver working product increments with regular reviews and quality checks.' },
      { title: 'Launch & learn', description: 'Prepare the release, measure the experience and plan the next product improvements.' },
    ],
    faqs: [
      { question: 'Can you help if the product idea is still early?', answer: 'Yes. Product discovery can help assess the user problem, narrow the scope and identify what should be tested first.' },
      { question: 'Do you work on mobile and web products?', answer: 'Yes. Engagements can cover responsive web products, mobile applications and the services that support them.' },
      { question: 'Can you stay involved after launch?', answer: 'Yes. Follow-on work may include product analytics, feedback-led improvements and roadmap planning.' },
    ],
  },
];
