/** Fly with Neuron consulting packages, in hours */
export const FLY_PACKAGES = [4, 10, 20];

export function flyPackage(hours: number): string {
  return `Fly with Neuron ${hours}`;
}

/** Neuron IQ Support, an annual subscription */
export const SUPPORT = {
  /** Hours of the Fly with Neuron package included */
  consultingHours: 4,
};

export const CONSULTING_ROLES = ['Certified Senior Software Engineer', 'Certified Software Architect'];

/** The length of a consulting day, in hours */
export const CONSULTING_DAY_HOURS = 8;

/** One step of the training or certification path */
export interface Level {
  name: string;
  /** How long it lasts and how it runs */
  detail?: string;
  /** Who it is for, or what it is for */
  note?: string;
}

/** The live session teams start from, booked with an intro call, before the training levels */
export const KICKSTART: Level = {
  name: 'Kickstart',
  detail: 'About 60 minutes, live',
  note: 'To start on the right foot',
};

/** First level first */
export const TRAINING: Level[] = [
  { name: 'Kick Off with Neuron AI', detail: '8 hours in two sessions' },
  { name: 'Expert on Neuron AI', detail: '2 days, with samples and classroom' },
];

/** First level first */
export const CERTIFICATIONS: Level[] = [
  { name: 'Use Neuron AI Certification', note: 'For developers who build agents with Neuron' },
  { name: 'Architectural Projects with Neuron Certification', note: 'For architects and tech leads' },
];
