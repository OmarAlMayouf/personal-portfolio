/**
 * The shape every language's interface strings must have.
 *
 * "Interface strings" are the small fixed words of the site itself: menu
 * items, button labels, form labels, screen-reader labels. Longer writing
 * about Omar and his projects lives in src/data.
 *
 * Because each language file is typed against this interface, forgetting to
 * translate a string is a build error, not a blank on the page.
 */
export interface UiStrings {
  meta: {
    title: string;
    description: string;
  };

  /** Labels read by screen readers; not visible on screen. */
  a11y: {
    skipToContent: string;
    home: string;
    primaryNav: string;
    sectionsNav: string;
    language: string;
    switchTheme: string;
    menu: string;
    introduction: string;
    portrait: string;
    /** Added, out of sight, to links that open in a new tab. */
    newTab: string;
  };

  /** The four sections, used by the header, the menu and the headings. */
  nav: {
    work: string;
    experience: string;
    about: string;
    contact: string;
  };

  actions: {
    talk: string;
    seeWork: string;
    resume: string;
    downloadPdf: string;
    codeOnGithub: string;
    code: string;
    live: string;
    allRepositories: string;
    backToTop: string;
  };

  hero: {
    now: string;
  };

  headings: {
    stack: string;
    education: string;
  };

  /** The rate-limiter demo. `{n}` and `{s}` are filled in by the script. */
  demo: {
    title: string;
    note: string;
    send: string;
    hint: string;
    gatekeeperLabel: string;
    status: {
      full: string;
      left: string;
      limited: string;
    };
    says: {
      idle: string;
      allowed: string;
      lastOne: string;
      blocked: string;
      poked: [string, string, string];
    };
  };

  contact: {
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    sent: string;
    failed: string;
    invalid: string;
    /** Shown when someone sends twice in quick succession. */
    wait: string;
    /** Shown instead of the form's button when JavaScript is switched off. */
    needsScript: string;
  };
}
