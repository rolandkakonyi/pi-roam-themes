# Pi Roam Themes

A collection of themes and layouts for [Pi Roam](https://pi.dev/).
Use them together or turn them on individually in **Plugins**.

- [**Frost**](frost/) changes the sidebar, message bubbles, composer and
  controls. Choose Graphite, Silver, Iris, Pacific or Blue under
  **Preferences > Appearance > Frost palette**. Light and dark mode follow
  Pi's theme setting.
- [**Focus**](focus/) puts recent sessions in date groups and compacts
  the header and composer. Select the context ring to see session usage.
  On phones, tap the title to show the tab strip.

For a compact layout with blue-to-indigo messages, enable both plugins and
choose **Pacific**. To keep Pi's original layout, turn off Focus.

## Install from GitHub

In **Plugins > Add plugin**, enter:

```text
git:github.com/rolandkakonyi/pi-roam-themes
```

Or use the Pi Roam CLI:

```sh
pi-roam plugin install git:github.com/rolandkakonyi/pi-roam-themes
```

This installs both plugins from one source. Review the source before
installing: Pi plugins can run server code. If you already have a local
copy of `rolandk.focus` or `rolandk.frost`, avoid installing a second copy
with the same ID.

Use **Plugins** to check for updates, disable a plugin, or remove the
collection. No npm package is needed to install these themes.

## Contributing

See [Contributing](CONTRIBUTING.md) for local checks and how to add a theme.
The collection is [MIT licensed](LICENSE).
