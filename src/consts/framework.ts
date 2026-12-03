/** Neuron AI, the open source framework */
export const FRAMEWORK = {
  license: 'MIT',
  /** The long-term version that Neuron IQ supports */
  version: 4,
  /** The version we help teams move from */
  previousVersion: 3,
  /** From v1 to the current version in less than this many years */
  yearsToCurrentVersion: 2,
  models: ['GPT', 'Claude', 'Gemini'],
  phpPlatforms: ['Laravel', 'Symfony', 'WordPress', 'Drupal', 'Joomla'],
  stats: {
    downloads: 1_500_000,
    stars: 2_200,
    forks: 260,
    contributors: 80,
  },
  /** From the announcement to the current version, oldest first */
  milestones: [
    { date: 'February 2025', text: 'Neuron AI is announced, open source under the MIT license' },
    { date: 'March 2025', text: 'Neuron v1, agents and RAG in PHP' },
    { date: 'September 2025', text: 'Neuron v2, event-driven workflows' },
    { date: 'March 2026', text: 'Neuron v3, everything is a workflow' },
    { date: 'October 2026', text: 'Neuron v4' },
  ],
};
