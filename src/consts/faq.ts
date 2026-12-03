import { FRAMEWORK } from './framework';

export interface FaqItem {
  question: string;
  answer: string;
}

/** The home page FAQ */
export const FAQ: FaqItem[] = [
  {
    question: 'Do I need Neuron IQ to use Neuron AI?',
    answer: `No. Neuron AI is open source under the ${FRAMEWORK.license} license. Neuron IQ adds the team that created it: support, consultancy and training.`,
  },
  {
    question: 'Do I need Neuron IQ to get security patches?',
    answer: 'No. Security patches are available to everyone. With Neuron IQ Support you get them with priority.',
  },
  {
    question: 'Which versions are supported?',
    answer: `Neuron v${FRAMEWORK.version}. If you are still on v${FRAMEWORK.previousVersion}, we help you move.`,
  },
  {
    question: 'Where do I start?',
    answer:
      'Book an intro call. We look at where your project stands and build the right path for your team: support, consultancy, training or a mix of them.',
  },
  {
    question: 'Are IQ-Stream and IQ-Platform part of Neuron IQ?',
    answer: 'No. They are standalone products, each with its own site. You can use them with or without Neuron IQ.',
  },
];
