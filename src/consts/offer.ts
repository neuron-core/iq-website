/** Fly with Neuron consulting packages, in hours */
export const FLY_PACKAGES = [4, 10, 20];

export function flyPackage(hours: number): string {
  return `Fly with Neuron ${hours}`;
}

export const NEURON_IQ = {
  /** Hours of the Fly with Neuron package included */
  consultingHours: 4,
};

export const NEURON_IQ_PREMIUM = {
  consultingHours: 10,
  deployments: ['SaaS', 'on-premise'],
  saasRegion: 'a European region (Amsterdam)',
  saasProvider: 'a US provider',
};

/** The Neuron IQ Premium console. `short` names the feature in the plans table. */
export const CONSOLE_FEATURES = [
  { name: 'Recovery and scheduling', short: 'recovery', text: 'From the last saved step' },
  { name: 'Live answers', short: 'live answers', text: 'Live to the user’s browser' },
  { name: 'Tracing and alerts', short: 'tracing', text: 'Watch your agents in production' },
  { name: 'Quality tests', short: 'tests', text: 'Results compared over time' },
  { name: 'Costs', short: 'costs', text: 'Tracked per application' },
  { name: 'Prompt management', short: 'prompts', text: 'Versions and changes without a release' },
];

export const CONSULTING_ROLES = ['Certified Senior Software Engineer', 'Certified Software Architect'];

/** One step of the training or certification path. Training and certification are sold apart from the plans. */
export interface Level {
  name: string;
  /** How long it lasts and how it runs */
  detail?: string;
  /** Who it is for */
  audience?: string;
}

/** The live session teams start from, booked with an intro call, before the training levels */
export const KICKSTART: Level = {
  name: 'Kickstart',
  detail: 'About 60 minutes, live',
  audience: 'For teams with a real project to start on Neuron',
};

/** First level first */
export const TRAINING: Level[] = [
  {
    name: 'Kick Off with Neuron AI',
    detail: '8 hours in two sessions',
    audience: 'For the developers building your first agents',
  },
  {
    name: 'Expert on Neuron AI',
    detail: '2 days, with samples and classroom',
    audience: 'For the people who design the architecture',
  },
];

/** First level first */
export const CERTIFICATIONS: Level[] = [
  { name: 'Use Neuron AI Certification', audience: 'For developers who build agents with Neuron' },
  {
    name: 'Architectural Projects with Neuron Certification',
    audience: 'For architects and tech leads who design agentic applications',
  },
];
