// /llms.txt (llmstxt.org): the site summarised for AI tools.
// Built from src/consts, so its facts match the pages.

import type { APIRoute } from 'astro';
import { CONTACT_FORM_URL, KICKSTART_CALL_URL, NEURON_AI_LINKS, NEURON_IQ_LINKS, PAGES, PARTNER_FORM_URL } from '../consts/links';
import { FRAMEWORK } from '../consts/framework';
import { CERTIFICATIONS, CONSOLE_FEATURES, FLY_PACKAGES, KICKSTART, NEURON_IQ, NEURON_IQ_PREMIUM, TRAINING, flyPackage } from '../consts/offer';
import { PARTNER_TIERS } from '../consts/partners';
import { formatList } from '../utils/format';

const consoleFeatures = formatList(CONSOLE_FEATURES.map((feature) => feature.name.toLowerCase()));
const tierNames = formatList(PARTNER_TIERS.map((tier) => tier.name));
const deployments = formatList(NEURON_IQ_PREMIUM.deployments, 'or');
const names = (levels: { name: string }[]) => formatList(levels.map((level) => level.name));

const body = `# Neuron IQ

> Neuron IQ is the Neuron distribution that includes support, consultancy, training and certifications from the team that created Neuron AI, plus the tools to take your agents to production.

Neuron AI is the first agentic framework of the PHP ecosystem, open source under the ${FRAMEWORK.license} license. Neuron IQ and Neuron IQ Premium come from the team that created it, and work with Neuron v${FRAMEWORK.version}.

- Neuron IQ: direct access to the team that created Neuron. It includes a direct, dedicated channel with the team, priority fixes for your bugs, [IQ-Stream](${NEURON_IQ_LINKS.stream}), and custom extensions development at reserved conditions. Annual subscription. Includes ${flyPackage(NEURON_IQ.consultingHours)}.
- Neuron IQ Premium (coming soon): the ready-to-use platform to run, monitor and improve your agents: ${consoleFeatures}. Annual subscription, as ${deployments}. Includes ${flyPackage(NEURON_IQ_PREMIUM.consultingHours)}.
- Fly with Neuron: specialist and advanced consulting packages from the people who created Neuron, of ${formatList(FLY_PACKAGES.map(String))} hours.
- Training and certification, sold separately from the plans: the ${KICKSTART.name}, a live session booked with an intro call, then the training levels ${names(TRAINING)}, and the certifications ${names(CERTIFICATIONS)}.

## Pages

- [Neuron IQ](${PAGES.home}): how the framework, Neuron IQ and Neuron IQ Premium fit together, what Neuron IQ includes, training and certification, and the FAQ
- [Neuron IQ Premium](${PAGES.premium}): the console, before and after, and how to run it: ${deployments}
- [Solutions](${PAGES.solutions}): consultancy and support, training and certification, and the plans compared
- [Partner Network](${PAGES.partners}): ${tierNames} partnership levels, and the Referral Partner

## Neuron AI

- [Website](${NEURON_AI_LINKS.website}): the open source framework
- [Documentation](${NEURON_AI_LINKS.docs})
- [GitHub](${NEURON_AI_LINKS.github})

## Contact

- [Talk to us](${CONTACT_FORM_URL}): Neuron IQ, Neuron IQ Premium, consultancy and training
- [Book your intro call](${KICKSTART_CALL_URL}): start your team on Neuron with a ${KICKSTART.name}
- [Become a partner](${PARTNER_FORM_URL}): join the Neuron Partner Network
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
