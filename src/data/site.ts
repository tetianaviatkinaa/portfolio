/**
 * Site-wide content: the single source for name, navigation, email, CV and profiles.
 * Used by the header, footer, home page ("Copy email", "Read my CV") and About (CV link).
 * Empty values are hidden in production builds and shown as a TODO reminder in the dev server.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface Contact {
  label: string;
  /** Leave empty until the real URL is known. */
  href: string;
}

export const site = {
  name: 'Tetiana Viatkina',
  /** TODO: real address. Plain address, no "mailto:". */
  email: '',
  /** TODO: e.g. '/cv.pdf' (file in public/) or a hosted URL. */
  cvUrl: '',
  nav: [
    { label: 'About', href: '/about' },
    { label: 'Experiments', href: '/experiments' },
  ] satisfies NavItem[],
  /** Other profiles, shown in the footer after email and CV. */
  profiles: [
    { label: 'LinkedIn', href: '' }, // TODO: profile URL
    { label: 'X', href: '' },        // TODO: profile URL, or remove if not needed
    { label: 'Threads', href: '' },  // TODO: profile URL, or remove if not needed
  ] satisfies Contact[],
};

/** Footer contacts, derived from the values above. */
export const contacts: Contact[] = [
  { label: 'Email', href: site.email ? `mailto:${site.email}` : '' },
  { label: 'CV', href: site.cvUrl },
  ...site.profiles,
];
