# Contributing to Pi Roam Themes

Small fixes and documentation improvements can go straight to a pull
request. For a new theme or a change to shared behavior, open a GitHub
issue first to discuss the design.

## Run the checks

Use Node.js 26.15.1 or later and npm. Component tests need Chrome or
Chromium. If Pi cannot find it, set `CHROMIUM_BIN` to the browser
executable. From the repository root:

```sh
npm ci --ignore-scripts
npm run check
npm test
```

For a single plugin, use `npm run check -w themes/frost` and
`npm test -w themes/frost` (or substitute `layouts/focus`).
Checks run TypeScript and Pi's plugin validator.
There is no build or publishing step.

For visual changes, try the checkout in a separate Pi Roam instance with
test conversations. Check light and dark mode, keyboard focus, a narrow
phone viewport in WebKit, and desktop Chromium. Verify that disabling
the plugin restores Pi's controls without disabling another plugin.

## Add a theme or layout

1. Put each independent visual theme in `themes/<name>/` and each layout
   in `layouts/<name>/`. Use lowercase, hyphenated names. A color variant
   of an existing theme belongs in that theme's palette, not a new plugin.
2. Follow the structure of [Frost](themes/frost/) or [Focus](layouts/focus/).
   Give the plugin a unique ID, a private package with `check` and `test`
   scripts, and its own README and tests. Keep styles and preferences
   inside the plugin. Set `"default": "off"` in the new `plugin.json` so
   an update won't change an existing user's appearance.
3. Run `npm install --ignore-scripts` at the root and commit the updated
   lockfile. npm and Pi discover direct child folders automatically via
   `workspaces` and `chord.plugins`. No registry edit is needed.
4. Add the plugin to the appropriate section of the [catalog](README.md).
   Run the checks above. Test switching themes, using the theme with
   and without a layout, and restoring the original appearance.

## Submit a change

Use imperative commit messages and one logical change per PR. Explain
the problem, result, checks and any new dependencies or permissions.
Include a regression test where practical and screenshots with synthetic
data for visual changes. Update affected docs and address review feedback.
AI assistance is welcome; review and validate everything you submit.

Keep secrets and personal data out of commits, screenshots and logs.
Do not post vulnerability details in a public issue or PR. Contributions
use the [MIT license](LICENSE); preserve third-party notices.
