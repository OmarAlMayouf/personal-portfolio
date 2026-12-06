# Omar AlMayouf · Portfolio

The source of [omaralmayouf.com](https://omaralmayouf.com): a one-page portfolio in English and Arabic, with light and dark themes.

It is built with [Astro](https://astro.build) and TypeScript and published as plain static files: HTML, CSS and about 18 kB of JavaScript. There is no framework running in the browser.

## Commands

Needs Node 22.23.4 or newer.

| Command           | What it does                                                             |
| ----------------- | ------------------------------------------------------------------------ |
| `npm install`     | Installs dependencies                                                    |
| `npm run dev`     | Starts the site at `http://localhost:4321`, reloading as you edit        |
| `npm run build`   | Type-checks everything, then builds the site into `dist/`                |
| `npm run preview` | Serves `dist/` locally, exactly as it will be published                  |
| `npm run check`   | Type-checks only                                                         |
| `npm run audit`   | Checks the dependencies for known vulnerabilities                        |
| `npm run favicons`| Rebuilds every size of the site icon from `src/assets/mascot/head.png`   |

## Where things are

```
src/
├── pages/            One file per address: index.astro is "/", ar/index.astro is "/ar/", 404.astro
├── layouts/          BaseLayout.astro: the <html>, <head> and <body> around every page
├── components/
│   ├── pages/        HomePage.astro: the page, assembled from its sections
│   ├── sections/     Hero, Work, Experience, About, Contact
│   ├── layout/       Header, Footer, Section (the numbered heading around a section)
│   ├── work/         Pieces only the Work section uses: project tiles, the live demo
│   ├── mascot/       The rope monkey
│   └── ui/           Small reusable pieces: Button, TextLink, Icon, LoopVideo
├── data/             What the page says about Omar: profile.ts, projects.ts, experience.ts
├── i18n/             The two languages: config, and the interface strings (strings/en.ts, strings/ar.ts)
├── config/           Facts that are not wording: site address and links, section order, the demo's rule
├── theme/            The look: tokens.css (the theme file), base.css, fonts.css, breakpoints.ts
├── scripts/          Everything that runs in the browser, as small TypeScript modules
└── assets/           Pictures that Astro resizes and converts at build time

public/               Files copied as they are: videos, the résumé, the site icons, robots.txt, theme-init.js
scripts/              Commands run by hand, not by the site build: make-favicons.mjs
docs/design-reference The approved design this code was built from
astro.config.ts       Site address, languages, content security policy, environment variables
vercel.json           Security and caching headers
```

## Coming from React

| In React                         | Here                                                                                                   |
| -------------------------------- | ------------------------------------------------------------------------------------------------------ |
| A component (`Thing.tsx`)        | `Thing.astro`. The part between the `---` fences is TypeScript that runs **once, at build time**; below it is the markup; `<style>` at the bottom is CSS that applies to this component only |
| Props                            | The same: `interface Props`, read from `Astro.props`                                                    |
| `children`                       | `<slot />`                                                                                             |
| `{list.map(...)}`, `{a && <b/>}` | The same                                                                                               |
| `className`                      | `class` (and `class:list` for conditional classes)                                                     |
| `useState`, `useEffect`          | There is none. The page is finished HTML. Where something must happen in the browser, the component ends with a `<script>` that calls one function from `src/scripts/` |
| React Router                     | Folders. A file in `src/pages/` is a page                                                              |
| A theme object or Tailwind config| `src/theme/tokens.css`                                                                                 |
| An i18n library                  | `src/i18n/`: a typed object per language. A missing translation is a build error                       |

The one idea to hold on to: **components build the HTML, scripts bring it to life.** A component never re-renders. A script finds elements by their `data-…` attributes, then fills them in, shows or hides them. Elements a script will need later (the demo's console lines, the monkey's poses) are already in the HTML, waiting.

## The theme file

[`src/theme/tokens.css`](src/theme/tokens.css) is the single place the look is defined. Every colour, font size, spacing step, radius and timing used anywhere is a variable from that file, so components contain no raw colours.

- **Palette, then meaning.** The raw colours (`--palette-lime`) are only used to define what a colour is for (`--color-accent`, `--color-surface`, `--color-text`). Components use the second kind.
- **Dark mode** redefines the meanings and nothing else. No component knows which theme is on. The site opens in light mode for everyone and switches only when a visitor presses the toggle; the device's own dark-mode setting is not followed.
- **Language** works the same way. Latin text gets capitals and letter-spacing in labels; Arabic gets neither and more line height. Those values follow the `lang` attribute, so an English word inside the Arabic page still looks like English.
- **A surface can re-point a token for what sits on it.** The lime Contact block sets `--color-link` to indigo; the dark demo console sets it to a lighter violet. Links and focus rings inside follow without knowing.

To change the look, edit the values. To add a new one, add a token first, then use it.

## Changing the content

| To change                                   | Edit                                                        |
| ------------------------------------------- | ----------------------------------------------------------- |
| Name, introduction, About text, facts       | `src/data/profile.ts`                                       |
| Projects                                    | `src/data/projects.ts` (pictures in `src/assets/projects/`) |
| Roles, technology stack, education          | `src/data/experience.ts`                                    |
| Menu words, button labels, form messages    | `src/i18n/strings/en.ts` and `ar.ts`                        |
| Email address, GitHub and LinkedIn links    | `src/config/site.ts`                                        |
| The theme the site opens in (light or dark) | `defaultTheme` in `src/config/site.ts`                      |
| The order of the sections                   | `src/config/sections.ts` and `src/components/pages/HomePage.astro` |
| The résumé                                  | Replace `public/omar-almayouf-resume.pdf`                   |
| The site icon (favicon)                     | Replace `src/assets/mascot/head.png`, then run `npm run favicons` |

Everything a visitor reads exists once per language, as `{ en: '…', ar: '…' }`. TypeScript refuses to build if one is missing.

Arabic house rules: everyday developer wording ("الكود", never "الشيفرة"), and the job title is "مساعد مهندس البرمجيات".

## The two monkeys

Both are stacks of still pictures; `data-pose` chooses which one shows, and every change of pose comes with a small body move so it never just swaps images.

- **The gatekeeper** stands in the rate-limiter demo. The demo runs a real fixed-window limiter in the browser (`src/scripts/demo/fixed-window.ts`); the gatekeeper jumps for a request that passes and puts its hand up for one that does not.
- **The rope monkey** hangs at the edge of the page and slides down as the page scrolls.
- Only one is on screen at a time. `src/scripts/mascot/handoff.ts` holds that rule; each monkey registers itself there and neither knows the other exists.

Visitors who ask their device for reduced motion get the poses without the movement, and still pictures instead of the looping clips.

## Performance

- **Loading.** The page is plain files. Pictures are resized and converted to WebP at build time, the three clips are only fetched when their tile nears the screen, and the fonts are split so a visitor downloads only the alphabet their page uses.
- **Only one clip plays at a time.** Chrome draws a page at full speed while one video plays, but slows the whole page down as soon as two play together. Measured on this page on a 120 Hz screen: 120 frames a second with one clip playing, about 35 with two or three. So the clips on screen take turns (`src/scripts/loop-video.ts`).
- **The monkeys cost nothing measurable.** Hiding them changed no frame times in the same test; their movement is transforms and opacity only.
- **If scrolling feels slow in Chrome on a laptop, check the battery first.** When the battery is low (20% by default), Chrome's Energy Saver lowers the frame rate of every page on every site; on this machine that measured 30 frames a second even for a plain text file.

## Security

- **Content security policy** (`astro.config.ts`). The page may only load its own files and may only send data to `api.emailjs.com`. There are no inline scripts, no inline styles and no `style` attributes anywhere, so the policy can forbid all three. Fonts are self-hosted; nothing is loaded from another site.
- **Headers** (`vercel.json`): no framing by other sites, HTTPS only, no MIME sniffing, a strict referrer policy, and camera, microphone, location and payment switched off.
- **Links that leave the site** open in a new tab with `rel="noopener noreferrer"`, from one shared definition (`src/components/ui/links.ts`).
- **No raw HTML is ever inserted.** Scripts write text with `textContent`.
- **The contact form** has a hidden trap field for bots, checks and trims every field, strips line breaks from the name and email, and allows one message per half minute per tab. Its Send button stays disabled until the script has loaded, so the form can never be submitted in a way that puts what was typed into the page address.
- **Secrets.** `.env` is ignored by git. `.env.example` shows the variable names.

A form that runs only in the browser cannot stop a determined sender by itself. The limits that matter live in the EmailJS dashboard, so check these three there:

1. Restrict requests to the `omaralmayouf.com` domain, if your plan offers that setting.
2. Set the recipient address in the template itself, not from the `{{to_email}}` value the page sends. Otherwise anyone holding the public key could use the account to email other people.
3. Keep "Allow EmailJS API for non-browser applications" switched off.

The three EmailJS identifiers are public by design (they ship inside the page's JavaScript), and earlier versions of this repository committed them. Rotating the public key in the dashboard is cheap if that is a concern.

## Deployment

The site deploys to Vercel as a static site with no adapter: Vercel recognises Astro, runs `npm run build` and publishes `dist/`.

In the Vercel project settings, add the three variables from `.env.example` (`PUBLIC_EMAILJS_SERVICE_ID`, `PUBLIC_EMAILJS_TEMPLATE_ID`, `PUBLIC_EMAILJS_PUBLIC_KEY`). Without them the site still builds and the form tells visitors to email directly.

---

© 2026 Omar AlMayouf. All rights reserved.
