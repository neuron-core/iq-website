/** Every "Talk to us" button */
export const CONTACT_FORM_URL = 'https://form.typeform.com/to/Ba6XOU1t';

/** Every "Book your intro call" button: the call that starts a Kickstart */
export const KICKSTART_CALL_URL = 'https://cal.com/inspector/neuron-ai-kickstart';

/** Every "Become a partner" button */
export const PARTNER_FORM_URL = 'https://form.typeform.com/to/VFw5Dc7x';

export const PRIVACY_POLICY_URL = 'https://inspector.dev/privacy-policy.pdf';

export const NEURON_AI_LINKS = {
  website: 'https://neuron-ai.dev/',
  docs: 'https://docs.neuron-ai.dev/',
  github: 'https://github.com/neuron-core/neuron-ai',
};

/** Neuron AI's social media pages */
export const NEURON_AI_SOCIAL = {
  linkedin: 'https://www.linkedin.com/company/106896704/',
  instagram: 'https://www.instagram.com/neuronai_php_adk/',
  x: 'https://x.com/neuronai_php',
};

export const PAGES = {
  home: '/',
  /** The Services page. It keeps the /solutions/ URL, already linked in published posts and newsletters. */
  services: '/solutions/',
  partners: '/partners/',
  about: '/about/',
};

/**
 * Switch to true once iq-platform.dev is online: IQ-Platform then links to its site
 * (in a new tab, like every outside link) and loses the "Coming soon" label, in the
 * header, the footer and on the home page. Until then it leads to the "Talk to us" form.
 */
const IQ_PLATFORM_LIVE = false;

export interface Product {
  name: string;
  href: string;
  /** "Visit iq-stream.dev", or "Talk to us" while the site is not online */
  linkLabel: string;
  /** e.g. "Coming soon" */
  badge?: string;
}

/** Standalone products, each with its own brand and its own site. They are not part of Neuron IQ. */
export const PRODUCTS: Record<'stream' | 'platform', Product> = {
  stream: { name: 'IQ-Stream', href: 'https://iq-stream.dev/', linkLabel: 'Visit iq-stream.dev' },
  platform: IQ_PLATFORM_LIVE
    ? { name: 'IQ-Platform', href: 'https://iq-platform.dev/', linkLabel: 'Visit iq-platform.dev' }
    : { name: 'IQ-Platform', href: CONTACT_FORM_URL, linkLabel: 'Talk to us', badge: 'Coming soon' },
};

export type NavLink = { label: string; href: string; badge?: string };

const servicesLink: NavLink = { label: 'Services', href: PAGES.services };

const serviceLinks: NavLink[] = [
  { label: 'Support', href: `${PAGES.services}#support` },
  { label: 'Consultancy', href: `${PAGES.services}#consultancy` },
  { label: 'Training', href: `${PAGES.services}#training` },
  { label: 'Certification', href: `${PAGES.services}#certification` },
];

const productLinks: NavLink[] = Object.values(PRODUCTS).map(({ name, href, badge }) => ({ label: name, href, badge }));

const pageLinks: NavLink[] = [
  { label: 'Partner Network', href: PAGES.partners },
  { label: 'About us', href: PAGES.about },
  { label: 'FAQ', href: `${PAGES.home}#faq` },
];

/**
 * Header navigation. `children` become a dropdown in the header (and indented links in the phone menu).
 * Outside links open in a new tab.
 */
export const MAIN_NAV: (NavLink & { children?: NavLink[] })[] = [
  { ...servicesLink, children: serviceLinks },
  { label: 'Products', href: `${PAGES.home}#products`, children: productLinks },
  ...pageLinks,
];

/** The footer's link groups: Neuron IQ's own pages, then the products */
export const FOOTER_NAV = {
  neuronIq: [servicesLink, ...pageLinks],
  products: productLinks,
};
