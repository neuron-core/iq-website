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

/** Neuron IQ packages with a website of their own */
export const NEURON_IQ_LINKS = {
  stream: 'https://iq-stream.dev/',
};

/** Neuron AI's social media pages */
export const NEURON_AI_SOCIAL = {
  linkedin: 'https://www.linkedin.com/company/106896704/',
  instagram: 'https://www.instagram.com/neuronai_php_adk/',
  x: 'https://x.com/neuronai_php',
};

export const PAGES = {
  home: '/',
  premium: '/premium/',
  solutions: '/solutions/',
  partners: '/partners/',
};

type NavLink = { label: string; href: string; external?: boolean };

/**
 * Header and footer navigation. `product` gives an item its product's color in the header.
 * `children` become a dropdown in the header (and indented links in the phone menu); the footer ignores them.
 * `external` opens a child in a new tab.
 */
export const MAIN_NAV: (NavLink & { product?: 'premium'; children?: NavLink[] })[] = [
  {
    label: 'Solutions',
    href: PAGES.solutions,
    children: [
      { label: 'Consultancy & Training', href: `${PAGES.solutions}#consultancy` },
      { label: 'Certifications', href: `${PAGES.solutions}#certification` },
      { label: 'Compare the plans', href: `${PAGES.solutions}#compare` },
      { label: 'IQ-Stream', href: NEURON_IQ_LINKS.stream, external: true },
      { label: 'IQ-Platform', href: PAGES.premium },
    ],
  },
  { label: 'Neuron IQ Premium', href: PAGES.premium, product: 'premium' },
  { label: 'Partner Network', href: PAGES.partners },
  { label: 'FAQ', href: `${PAGES.home}#faq` },
];
