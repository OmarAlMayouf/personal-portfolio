/**
 * The contact form.
 *
 * The site has no server of its own, so the message is handed to EmailJS,
 * a service built to be called straight from a web page, which emails it on.
 * Its three identifiers come from environment variables (see .env.example);
 * they are public by design and end up in this script either way.
 *
 * What protects the form, in order:
 *   1. The content security policy only lets this page talk to
 *      api.emailjs.com, so nothing typed here can be sent anywhere else.
 *   2. A hidden field that people never see: whatever fills it is a bot,
 *      and is quietly ignored.
 *   3. Every field is checked and trimmed before sending, and line breaks
 *      are stripped from the name and email so they cannot smuggle extra
 *      email headers.
 *   4. One message per half minute from the same browser tab.
 *
 * None of this stops someone determined: a browser-only form cannot. The
 * limits that matter are set in the EmailJS dashboard (allowed domain, the
 * recipient fixed in the template). The README lists them.
 */
import { PUBLIC_EMAILJS_PUBLIC_KEY, PUBLIC_EMAILJS_SERVICE_ID, PUBLIC_EMAILJS_TEMPLATE_ID } from 'astro:env/client';

import { site } from '@/config/site';
import type { UiStrings } from '@/i18n/strings/schema';

type Messages = UiStrings['contact'];

const ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';

/** Give up on a request that has not answered by then. */
const TIMEOUT_MS = 15_000;
/** The shortest time between two messages from one tab. */
const COOL_DOWN_MS = 30_000;
const LAST_SENT_KEY = 'contact:last-sent';

/** The same limits as the `maxlength` attributes in Contact.astro. */
const MAX_LENGTH = { name: 100, email: 254, message: 4000 } as const;

type FieldName = keyof typeof MAX_LENGTH;

/** One line of text: no line breaks or other control characters, no stray spaces. */
const oneLine = (value: string): string =>
  value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();

const readLastSent = (): number => {
  try {
    return Number(window.sessionStorage.getItem(LAST_SENT_KEY)) || 0;
  } catch {
    return 0;
  }
};

const rememberSent = (): void => {
  try {
    window.sessionStorage.setItem(LAST_SENT_KEY, String(Date.now()));
  } catch {
    // Storage can be blocked (private mode). The limit then lasts until the page reloads.
  }
};

export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;

  const submit = form.querySelector<HTMLButtonElement>('[data-contact-submit]');
  const status = form.querySelector<HTMLElement>('[data-contact-status]');
  if (!submit || !status) return;

  let messages: Messages;
  try {
    messages = JSON.parse(form.dataset.messages ?? '') as Messages;
  } catch {
    return;
  }

  const field = (name: FieldName): HTMLInputElement | HTMLTextAreaElement | null =>
    form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${name}"]`);

  const say = (text: string, state: 'ok' | 'error' | 'busy'): void => {
    status.textContent = text;
    status.dataset.state = state;
  };

  let sending = false;
  let lastSentAt = readLastSent();

  // The button starts disabled in the HTML, so without this script the form cannot be submitted at all.
  submit.disabled = false;

  // A field stops being marked wrong as soon as it is edited.
  form.addEventListener('input', (event) => {
    if (event.target instanceof Element) event.target.removeAttribute('aria-invalid');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;

    const data = new FormData(form);
    const text = (name: string): string => {
      const value = data.get(name);
      return typeof value === 'string' ? value : '';
    };

    // The trap: a field hidden from people. Pretend it worked, so the bot learns nothing.
    if (text('topic') !== '') {
      form.reset();
      say(messages.sent, 'ok');
      return;
    }

    const name = oneLine(text('name')).slice(0, MAX_LENGTH.name);
    const email = oneLine(text('email')).slice(0, MAX_LENGTH.email);
    const message = text('message').trim().slice(0, MAX_LENGTH.message);

    // The browser's own rules (required, a real email address, the length limits) decide what is valid.
    const cleaned = { name, email, message };
    const invalid = (['name', 'email', 'message'] as const).filter((key) => {
      const element = field(key);
      const bad = !element || cleaned[key] === '' || !element.checkValidity();
      if (bad) element?.setAttribute('aria-invalid', 'true');
      else element?.removeAttribute('aria-invalid');
      return bad;
    });

    const firstInvalid = invalid[0];
    if (firstInvalid) {
      say(messages.invalid, 'error');
      field(firstInvalid)?.focus();
      return;
    }

    if (Date.now() - lastSentAt < COOL_DOWN_MS) {
      say(messages.wait, 'error');
      return;
    }

    // Without the three identifiers there is nowhere to send to: say so honestly.
    if (!PUBLIC_EMAILJS_SERVICE_ID || !PUBLIC_EMAILJS_TEMPLATE_ID || !PUBLIC_EMAILJS_PUBLIC_KEY) {
      say(messages.failed, 'error');
      return;
    }

    sending = true;
    submit.disabled = true;
    say(messages.sending, 'busy');

    try {
      const now = new Date();
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // No cookies, and only this site's origin as the referrer.
        credentials: 'omit',
        referrerPolicy: 'strict-origin',
        signal: AbortSignal.timeout(TIMEOUT_MS),
        body: JSON.stringify({
          service_id: PUBLIC_EMAILJS_SERVICE_ID,
          template_id: PUBLIC_EMAILJS_TEMPLATE_ID,
          user_id: PUBLIC_EMAILJS_PUBLIC_KEY,
          // These names are the ones the EmailJS template expects.
          template_params: {
            from_name: name,
            from_email: email,
            message,
            to_email: site.email,
            time: now.toLocaleString('en-GB'),
            year: now.getFullYear(),
          },
        }),
      });
      if (!response.ok) throw new Error(`EmailJS answered ${response.status}`);

      lastSentAt = Date.now();
      rememberSent();
      form.reset();
      say(messages.sent, 'ok');
    } catch {
      say(messages.failed, 'error');
    } finally {
      sending = false;
      submit.disabled = false;
    }
  });
}
