# mitisha-portfolio
mitisha-portfolio

# Mitisha Sareriya: Portfolio

A static portfolio built with HTML, Tailwind CSS v4 and plain JavaScript.

## View it
Open `index.html` in a browser. The compiled stylesheet is already in `assets/css/style.css`, so no build step is needed to view or host it.

## Edit it
- Text and sections: `index.html`
- Skills: the `.skill-row` items in the `#skills` section of `index.html`
- Projects: the `article.project` cards in `#projects-grid`. Each card's `data-category` (`enterprise`, `commerce` or `cms`) drives the filter buttons. Everything is plain HTML, so search engines can read it.
- Project links: the cards have no Live Demo or GitHub links because none have been supplied. To add one, put an `<a href="..." target="_blank" rel="noopener" class="btn btn-outline">Live demo</a>` next to the tags in that card.
- Hero rotating phrases: the `.rotator` list in the `#home` section
- Experience, education and NCC: the `#timeline` list in `#experience`
- Colours: the CSS variables at the top of `src/input.css` (`:root` is the light theme, `.dark` the dark theme, which is the default)
- Resume download: replace `assets/resume/Mitisha_Sareriya_Resume.pdf`

After changing classes or `src/input.css`, rebuild the CSS:

```bash
npm install
npm run build      # one-off, minified
npm run dev        # rebuilds on every save
```

## Host it
Upload the folder (without `node_modules` and `src`) to any static host, such as GitHub Pages, Netlify or Vercel.

## Extras
- Fonts (Inter, Space Grotesk and Instrument Serif) are stored inside `assets/css/fonts.css`, so the page needs no font service and works offline. Licences are in `assets/fonts/`.
- `404.html` is shown by most static hosts when a link is broken.
- Printing the page (Ctrl+P) hides the menu and form and prints the content as a plain document.
- The email address in the Contact section has a Copy button.
- Motion (loader, text reveals, custom cursor, magnetic buttons, card tilt, parallax) switches off when the visitor's system asks for reduced motion, and the custom cursor only appears with a mouse or trackpad. All content is visible with JavaScript turned off.

## Contact form
The form has no server. It checks the fields, then opens the visitor's email app with the message addressed to sareriyamitisha@gmail.com.

## SEO
- Page title, description, Open Graph and Twitter tags, and `ProfilePage` / `Person` structured data are in the `<head>` of `index.html`.
- `robots.txt` allows all crawlers.
- Once the site has its own address (for example `https://mitisha.dev`):
  1. add `<link rel="canonical" href="https://YOUR-DOMAIN/">` and `<meta property="og:url" content="https://YOUR-DOMAIN/">` to the `<head>`;
  2. change `og:image` and `twitter:image` to the full address, `https://YOUR-DOMAIN/assets/img/og-image.jpg` (LinkedIn and WhatsApp previews need a full address);
  3. add a `sitemap.xml` with that address and a `Sitemap:` line in `robots.txt`;
  4. submit the site in Google Search Console.
