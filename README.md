# Pi Roam Themes

A collection of themes and layouts for [Pi Roam](https://pi.dev/).
Choose a theme for the appearance and an optional layout for how you work.
Each has its own switch in **Plugins**. For a compact layout with
blue-to-indigo messages, enable Frost and Focus and choose **Pacific**.

## Themes

- [**Frost**](themes/frost/) styles the sidebar, message bubbles, composer
  and controls. Choose Graphite, Silver, Iris, Pacific or Blue under
  **Preferences > Appearance > Frost palette**. Light and dark mode follow
  Pi's theme setting.

## Layouts

- [**Focus**](layouts/focus/) groups recent sessions by date and compacts
  the header and composer. Select the context ring to see session usage.
  On phones, tap the title to show the tab strip. Turn off Focus to keep
  Pi's original layout without changing your theme.

## Install from GitHub

In **Plugins > Add plugin**, enter:

```text
git:github.com/rolandkakonyi/pi-roam-themes
```

Or use the Pi Roam CLI:

```sh
pi-roam plugin install git:github.com/rolandkakonyi/pi-roam-themes
```

This installs the collection from one source. Use one theme at a time
to avoid conflicting styles. Review the source before installing:
Pi plugins can run server code. If you already have a local
copy of `rolandk.focus` or `rolandk.frost`, avoid installing a second copy
with the same ID.

Use **Plugins** to check for updates, disable a plugin, or remove the
collection. No npm package is needed to install these themes.

## Contributing

See [Contributing](CONTRIBUTING.md) for local checks and how to add a theme.
The collection is [MIT licensed](LICENSE).
