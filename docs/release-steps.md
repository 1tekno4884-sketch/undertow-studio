# Publishing the Betas tab (Android 7 builds)

Prepared on local branch `betas-tab` (NOT pushed). Nothing here has been published yet.

## 0. Before publishing: rebuild if the apps moved on
The APKs in `~/Projects/wt/a7-out/` were built from branch `u6-a7` on top of Ripple 1.9 (versionCode 12) and Sonar 2.6 (versionCode 9).
If workstream F (client hardening) or any other change landed on master afterwards, rebase and rebuild first:

    cd ~/Projects/wt/ripple-u6-a7 && git rebase master      # and ~/Projects/wt/sonar-u6-a7 && git rebase main
    export JAVA_HOME=~/Android/jdk21
    flock /tmp/sonar-gradle.lock ./gradlew --offline --no-daemon -Pa7 :app:assembleRelease     # in each worktree
    cp app/build/outputs/apk/release/app-release.apk ~/Projects/wt/a7-out/Ripple-Android7.apk   # / Sonar-Android7.apk

If the version numbers change, update on this branch: the two Betas cards in index.html (version tag, size, Sonar release URL
`sonar-<ver>-a7`), the two "(Android 7 beta)" JSON-LD entries, and the tag below.

## 1. Sonar APK as a GitHub Release asset (too big for the repo, ~95 MB)

    gh release create sonar-2.6-a7 ~/Projects/wt/a7-out/Sonar-Android7.apk \
      --repo 1tekno4884-sketch/undertow-studio \
      --title "Sonar 2.6 (Android 7 beta)" --prerelease \
      --notes "Experimental Android 7 build of Sonar 2.6 (versionName 2.6-a7). Some effects and call extras are reduced. Made by Brayden."

The site links to `.../releases/download/sonar-2.6-a7/Sonar-Android7.apk`; check it downloads before pushing the site.

## 2. Ripple APK + site (repo root, ~11 MB)
`Ripple-Android7.apk` is already committed on `betas-tab` (replace it with the rebuilt file if you rebuilt). Then:

    cd ~/site-build/undertow-studio
    git checkout main && git pull --rebase
    git merge --no-ff betas-tab        # or: git rebase main betas-tab, then fast-forward main
    git push origin main

GitHub Pages deploys on push. Verify: https://1tekno4884-sketch.github.io/undertow-studio/#betas (Betas chip + nav link,
two cards, both Download buttons, feedback blocks).

## Notes
- Do not touch google4181ba9e057dbe17.html. Old a7 APKs: when a new a7 build replaces `Ripple-Android7.apk`, `git mv` the old one to `archive/` first (same rule as other apps).
- Install: same applicationId and signing key as the normal apps, versionCode identical, so it replaces the normal app on an Android 7 phone and normal updates later replace it. Normal builds cannot install on Android 7 (minSdk 29).
- Page without JavaScript: a `<noscript>` rule makes the cards visible; the Betas section is always in the page (the chip only filters).
