/**
 * Site-wide content: name, navigation and contacts.
 * TODO: fill in the real contact details. Contacts without an href are hidden in
 * production builds and shown as a TODO reminder in the dev server.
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
  nav: [
    { label: 'About', href: '/about' },
    { label: 'Experiments', href: '/experiments' },
  ] satisfies NavItem[],
  contacts: [
    { label: 'Email', href: '' },    // TODO: 'mailto:…'
    { label: 'CV', href: '' },       // TODO: e.g. '/cv.pdf' (file in public/)
    { label: 'LinkedIn', href: '' }, // TODO: profile URL
    { label: 'X', href: '' },        // TODO: profile URL, or remove if not needed
    { label: 'Threads', href: '' },  // TODO: profile URL, or remove if not needed
  ] satisfies Contact[],
};
