# Contributing to Pi Roam Themes

Small fixes and documentation improvements can go straight to a pull
request. For a new theme or a change to shared behavior, open a GitHub
issue first to discuss the design.

## Run the checks

Use Node.js 26.15.1 or later and npm. From the repository root:

```sh
npm ci --ignore-scripts
npm run check
npm test
```

For a single plugin, use `npm run check -w focus` and `npm test -w focus`
(or substitute `frost`). Checks run TypeScript and Pi's plugin validator.
There is no build or publishing step.

For visual changes, try the checkout in a separate Pi Roam instance with
test conversations. Check light and dark mode, keyboard focus, a narrow
phone viewport in WebKit, and desktop Chromium. Verify that disabling
the plugin restores Pi's controls without disabling another plugin.

## Add a theme

Give the plugin its own folder, manifest, unique ID, private package,
README and tests. List its folder in both `workspaces` and `chord.plugins`
in the root `package.json`, update the lockfile with npm and add it to the
README. Keep changes scoped to that plugin so users can turn it off
independently. Test it both alone and with the other plugins enabled.

## Submit a change

Use imperative commit messages and one logical change per PR. Explain
the problem, result, checks and any new dependencies or permissions.
Include a regression test where practical and screenshots with synthetic
data for visual changes. Update affected docs and address review feedback.
AI assistance is welcome; review and validate everything you submit.

Keep secrets and personal data out of commits, screenshots and logs.
Do not post vulnerability details in a public issue or PR. Contributions
use the [MIT license](LICENSE); preserve third-party notices.
