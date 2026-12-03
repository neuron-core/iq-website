// /llms.txt (llmstxt.org): the site summarised for AI tools.
// Built from src/consts, so its facts match the pages.

import type { APIRoute } from 'astro';
import { CONTACT_FORM_URL, KICKSTART_CALL_URL, NEURON_AI_LINKS, PAGES, PARTNER_FORM_URL, PRODUCTS } from '../consts/links';
import { FRAMEWORK } from '../consts/framework';
import { CERTIFICATIONS, FLY_PACKAGES, KICKSTART, SUPPORT, TRAINING, flyPackage } from '../consts/offer';
import { PARTNER_TIERS } from '../consts/partners';
import { formatList } from '../utils/format';

const tierNames = formatList(PARTNER_TIERS.map((tier) => tier.name));
const names = (levels: { name: string }[]) => formatList(levels.map((level) => level.name));
const products = formatList(Object.values(PRODUCTS).map(({ name, href, badge }) => `[${name}](${href})${badge ? ` (${badge.toLowerCase()})` : ''}`));

const body = `# Neuron IQ

> Neuron IQ is support, consultancy and training from the team behind Neuron AI, the first agentic framework of the PHP ecosystem.

Neuron AI is open source under the ${FRAMEWORK.license} license. Neuron IQ adds the team that created it, and works with Neuron v${FRAMEWORK.version}.

- Support: an annual subscription. A direct, dedicated channel with the team that created Neuron, priority fixes for your bugs, priority security patches and bug fixes on v${FRAMEWORK.version}, help to move from v${FRAMEWORK.previousVersion} to v${FRAMEWORK.version}, ${SUPPORT.consultingHours} hours of specialist consulting (${flyPackage(SUPPORT.consultingHours)}) and custom extensions at reserved conditions.
- Consultancy: Fly with Neuron packages of specialist and advanced consulting, of ${formatList(FLY_PACKAGES.map(String))} hours; consulting days for longer projects; custom extensions and modules on request.
- Training: the ${KICKSTART.name}, a live session booked with an intro call, then the training levels ${names(TRAINING)}.
- Certification: ${names(CERTIFICATIONS)}.

${products} are standalone products, each with its own site. They are not part of Neuron IQ.

## Pages

- [Neuron IQ](${PAGES.home}): the three ways we work with your team, the training path, the products and the FAQ
- [Services](${PAGES.services}): support, consultancy, training and certification
- [About us](${PAGES.about}): the team that created Neuron AI, where it comes from and the milestones from v1 to v${FRAMEWORK.version}
- [Partner Network](${PAGES.partners}): ${tierNames} partnership levels, and the Referral Partner

## Neuron AI

- [Website](${NEURON_AI_LINKS.website}): the open source framework
- [Documentation](${NEURON_AI_LINKS.docs})
- [GitHub](${NEURON_AI_LINKS.github})

## Contact

- [Talk to us](${CONTACT_FORM_URL}): support, consultancy, training and certification
- [Book your intro call](${KICKSTART_CALL_URL}): start your team on Neuron with a ${KICKSTART.name}
- [Become a partner](${PARTNER_FORM_URL}): join the Neuron Partner Network
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
