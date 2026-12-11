# Undertow Studio

Static website files. Made by Brayden.

## Conventions

- **Never remove or edit `google4181ba9e057dbe17.html`** (Google Search Console verification). Keep it unlinked.
- **Version archive:** when an app is updated, `git mv <file> archive/<App>-<oldversion>.<ext>` *before* copying the
  new file in, then add a row for the old version in `archive.html` and keep its "Current" row up to date.
- Every download shows its SHA-256 next to the install steps; update it whenever the file changes.
- Cards have `data-updated="<ISO time>"`; set it to the release time to show the "Recently updated" tag for 24 h.
- **Hidden downloads:** the MAC Switcher files (`MacSwitch-linux.tar.gz`, `MacSwitch-macos.dmg`,
  `MacSwitch-windows.exe`, v1.0 at `archive/MacSwitch-hyprland-1.0.tar.gz` and the 2.0 Python zips at
  `archive/MacSwitch-{macos,windows}-2.0-python.zip`) are only linked from the secret box on
  the Keybinds card (`#secretBox` / `#secretDl`, opened by double-clicking the Keybinds icon). Their links use
  `data-href`, which the reveal script turns into `href`. They are deliberately not listed in `archive.html`.
- Desktop apps: Keybinds sources live in `~/.config/noctalia/plugins/keybinds` (Linux) and `~/Projects/Keybinds-mac`
  (macOS native app; built by GitHub Actions in the private repo `keybinds-mac`, `gh run download`); MAC Switcher in
  `~/Projects/MacSwitch` (`python3 build.py` builds the Linux tarball; the .dmg and .exe come from GitHub Actions in
  the private repo `macswitch`). The Mac and Windows builds are unsigned (ad-hoc signed on macOS, not notarized).

## Size limit (GitHub Pages: 1 GB)
The published site must stay under 1 GB. Large old APKs live as assets of the GitHub release `archive-apks`
(uploaded server-side by `.github/workflows/archive-to-release.yml`: edit the file list, run it with `gh workflow run`,
then `git rm` the files and point archive.html at `releases/download/archive-apks/<file>`). Big current APKs (Sonar, Reef) are release assets too.
