# FAQ Accordion Block

A dynamic Gutenberg block for WordPress: an accessible FAQ accordion that renders on the
server and ships `FAQPage` structured data for search engines.

Built with `@wordpress/scripts` (block.json metadata, `apiVersion: 3`), PHP 7.4+ and
WordPress 6.4+.

## Features

- **Dynamic block** — markup comes from `render.php`, so existing posts pick up template or
  styling changes without re-saving the post.
- **Server-side render** — the front end works without JavaScript; the accordion uses the
  native `<details>/<summary>` element.
- **Editor controls** — add, remove and reorder questions, edit answer text, and choose
  whether several answers may stay open at once.
- **Accessible by design** — keyboard operable, no ARIA hacks, visible focus from the theme,
  respects reduced motion in the transition.
- **FAQPage JSON-LD** — emitted once per block, with markup stripped from the JSON values so
  the schema stays valid.
- **Safe output** — questions escaped with `esc_html()`, answers filtered through
  `wp_kses_post()`, JSON encoded with `wp_json_encode()`.
- **Guard against drafts** — half-filled question/answer pairs are skipped instead of
  rendering empty rows.

## Requirements

| Item | Version |
|---|---|
| WordPress | 6.4 or newer |
| PHP | 7.4 or newer |
| Node.js (build only) | 20 |

## Install

### From a release ZIP

Download `faq-accordion.zip` from the releases page and upload it under
*Plugins → Add New → Upload Plugin*. The compiled assets in `build/` are committed, so no
build step is needed on the server.

### From source

```bash
npm ci
npm run build      # development build with watch: npm run start
```

Then place the folder in `wp-content/plugins/faq-accordion` and activate it.

## Local development with Docker

```bash
docker compose up -d
```

The stack starts WordPress on <http://localhost:8080> (admin / admin), installs it, and
activates the plugin. Docker Compose mounts this repository as the plugin directory, so
`npm run start` rebuilds assets live while you edit the block.

## Usage

1. Edit a post or page and insert the **FAQ Accordion** block.
2. Add questions in the block toolbar or the inline button.
3. Switch *Allow multiple open answers* off for an exclusive accordion.
4. Fill in each question and answer; empty pairs are not rendered.

## Project structure

```
.
├── block.json              Block metadata: attributes, supports, asset and render paths
├── faq-accordion.php       Plugin bootstrap: registers the block, loads translations
├── render.php              Server-side markup and JSON-LD
├── src/
│   ├── index.js            Registers the block, imports styles
│   ├── edit.js             Editor UI (repeater, inspector controls)
│   ├── editor.scss         Editor-only styles
│   └── style.scss          Front-end styles
├── build/                  Committed, compiled assets
└── .github/workflows/ci.yml
```

## Technical notes

- `save: () => null` is intentional: the block is dynamic, so nothing is stored in
  `post_content` apart from the attributes.
- `supports.anchor` adds an HTML anchor; `supports.spacing` exposes margin and padding
  controls from `theme.json`.
- The exclusive mode relies on the `name` attribute of `<details>` (Chrome 120+, Safari
  17.2+, Firefox 130+) and degrades gracefully to a normal accordion elsewhere.
- CI lints JS and PHP, rebuilds the block, and fails if `build/` differs from the committed
  output — this keeps the release ZIP trustworthy.

## License

MIT — see [LICENSE](LICENSE).
