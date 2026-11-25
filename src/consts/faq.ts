import { FRAMEWORK } from './framework';
import { NEURON_IQ_PREMIUM } from './offer';

export interface FaqItem {
  question: string;
  answer: string;
}

/** Shared by the home and Neuron IQ Premium pages, each picks its own. */
export const FAQ = {
  free: {
    question: 'Is Neuron still open source?',
    answer: `Yes. The framework is open source under the ${FRAMEWORK.license} license.`,
  },
  distribution: {
    question: 'What does “the Neuron distribution” mean?',
    answer: 'The same open source framework everyone uses, with no separate codebase, plus the team that created it: support, consultancy, training and certifications, and the tools to take your agents to production.',
  },
  whyPay: {
    question: 'What are the advantages of Neuron IQ if the framework is open source?',
    answer: 'You work directly with the team that created Neuron: a dedicated channel, priority on your bugs, and consultancy when you upgrade or make important decisions. You also get IQ-Stream, and custom extensions development at reserved conditions. Training and certification for your team are available separately.',
  },
  securityPatches: {
    question: 'Do I need Neuron IQ to get security patches?',
    answer: 'No. Security patches are available to everyone. With Neuron IQ and Neuron IQ Premium you get them with priority.',
  },
  versions: {
    question: 'Which versions are supported?',
    answer: `Neuron IQ and Neuron IQ Premium work with Neuron v${FRAMEWORK.version}. If you are on v${FRAMEWORK.previousVersion}, we help you move.`,
  },
  data: {
    question: 'Where is my data?',
    answer: `With Neuron IQ Premium you choose: our cloud, in ${NEURON_IQ_PREMIUM.saasRegion} hosted by ${NEURON_IQ_PREMIUM.saasProvider}, or on-premise in your own infrastructure.`,
  },
  compliance: {
    question: 'Does it make my company compliant with the AI Act or GDPR?',
    answer: 'No software can do that alone. On-premise keeps the data recorded by the platform inside your company, and the legal assessment stays with you.',
  },
  availability: {
    question: 'When will Neuron IQ Premium be available?',
    answer: 'It is coming soon. Get in touch to be among the first companies to try it.',
  },
} satisfies Record<string, FaqItem>;
