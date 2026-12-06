import { defineConfig, envField } from 'astro/config';

/**
 * Astro builds this site to plain static files (HTML, CSS and a little
 * JavaScript). Nothing here runs on a server when a visitor opens the page.
 */
export default defineConfig({
  site: 'https://omaralmayouf.com',
  output: 'static',
  compressHTML: true,

  // English lives at "/", Arabic at "/ar/".
  i18n: {
    locales: ['en', 'ar'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },

  build: {
    // Every stylesheet is its own file, never an inline <style>, so the
    // content security policy can refuse inline styles outright.
    inlineStylesheets: 'never',
  },

  vite: {
    build: {
      // Small fonts and images are normally embedded into the CSS as "data:"
      // addresses. Keeping every asset a real file lets the policy below
      // refuse "data:" sources altogether.
      assetsInlineLimit: 0,
    },
  },

  security: {
    /**
     * Content Security Policy. Astro writes it into every page as a <meta>
     * tag and adds hashes for the scripts and styles it bundles itself.
     * Anything not listed here is blocked by the browser.
     * (frame-ancestors cannot be set from a <meta> tag, so that one is sent
     * as a real header from vercel.json.)
     */
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self'",
        "media-src 'self'",
        "font-src 'self'",
        // The contact form posts to EmailJS and nowhere else.
        "connect-src 'self' https://api.emailjs.com",
        "form-action 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        'upgrade-insecure-requests',
      ],
    },
  },

  /**
   * Environment variables, typed and checked at build time.
   * These three are public identifiers (EmailJS is designed to be called from
   * the browser), but they still stay out of git: see .env.example.
   */
  env: {
    schema: {
      PUBLIC_EMAILJS_SERVICE_ID: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_EMAILJS_TEMPLATE_ID: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_EMAILJS_PUBLIC_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
    },
  },

  // No Markdown on this site. Its code highlighter writes inline styles, which the
  // content security policy forbids, so it is switched off rather than left to warn.
  markdown: { syntaxHighlight: false },

  devToolbar: { enabled: false },
});
