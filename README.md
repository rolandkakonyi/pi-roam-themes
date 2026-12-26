# Pi Roam Themes

A collection of themes and layouts for [Pi Roam](https://pi.dev/).
Choose a theme for the appearance and an optional layout for how you work.
Each has its own switch in **Plugins**. For a compact layout with
blue-to-indigo messages, enable Frost and Focus and choose **Pacific**.

[Install from GitHub](#install-from-github) · [Themes](#themes) · [Layouts](#layouts)

## Themes

### [Frost](themes/frost/)

Frost styles the sidebar, message bubbles, composer and controls. Choose
a palette under **Preferences > Appearance > Frost palette**. Light and
dark mode follow Pi's theme setting.

Each pair shows the same sample conversation with Focus enabled, in
light mode on the left and dark mode on the right.

#### Graphite (default)

<p>
  <img src="screenshots/graphite-light.webp" width="49%" alt="Graphite in light mode: soft gray messages on a neutral canvas">
  <img src="screenshots/graphite-dark.webp" width="49%" alt="Graphite in dark mode: soft gray messages on a neutral canvas">
</p>

#### Silver

<p>
  <img src="screenshots/silver-light.webp" width="49%" alt="Silver in light mode: outlined silver messages with tapered corners">
  <img src="screenshots/silver-dark.webp" width="49%" alt="Silver in dark mode: outlined silver messages with tapered corners">
</p>

#### Iris

<p>
  <img src="screenshots/iris-light.webp" width="49%" alt="Iris in light mode: lavender gradient messages">
  <img src="screenshots/iris-dark.webp" width="49%" alt="Iris in dark mode: lavender gradient messages">
</p>

#### Pacific

<p>
  <img src="screenshots/pacific-light.webp" width="49%" alt="Pacific in light mode: blue-to-indigo messages on a neutral canvas">
  <img src="screenshots/pacific-dark.webp" width="49%" alt="Pacific in dark mode: blue-to-indigo messages on a neutral canvas">
</p>

#### Azure

<p>
  <img src="screenshots/azure-light.webp" width="49%" alt="Azure in light mode: sky blue to deep blue messages on a neutral canvas">
  <img src="screenshots/azure-dark.webp" width="49%" alt="Azure in dark mode: sky blue to deep blue messages on a neutral canvas">
</p>

#### Blue

<p>
  <img src="screenshots/blue-light.webp" width="49%" alt="Blue in light mode: blue messages and a tinted sidebar">
  <img src="screenshots/blue-dark.webp" width="49%" alt="Blue in dark mode: blue messages and a tinted sidebar">
</p>

## Layouts

### [Focus](layouts/focus/)

Focus groups recent sessions by date and compacts the header and composer.
On phones, tap the title to show the tab strip or the context ring to see
session details. Turn off Focus to keep Pi's original layout without
changing your theme.

<p align="center">
  <img src="screenshots/focus-light.webp" width="34%" alt="Focus on a phone with the Pacific palette and session details open in light mode">
  <img src="screenshots/focus-dark.webp" width="34%" alt="Focus on a phone with the Pacific palette and compact composer in dark mode">
</p>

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
