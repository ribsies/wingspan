# Wingspan scorecard

An unofficial score sheet for Wingspan games played with nectar. One page, no framework and no dependencies.

- One to five players, each with a color.
- Totals, round goals, nectar rows, ties and the unused food tie-break are worked out for you.
- The game in progress and past games are saved on the device.

## iPhone Home Screen app

Open https://ribsies.github.io/wingspan/ in Safari, tap Share, then **Add to Home Screen**. It gets its own icon,
opens full screen, and works offline after it has been opened once with a connection. The Home Screen app keeps
its own saved games, separate from the ones in Safari.

A new version downloads in the background when the app is opened with a connection. It shows straight away if nothing
has been tapped yet, otherwise the next time you come back to the app. Saved games are kept.

## Run it

Needs Node 22 or later.

```
node build.mjs
npx serve out
```

## Publishing

Every push to `main` builds the app and publishes it to GitHub Pages (`.github/workflows/pages.yml`).
This needs **Settings > Pages > Source** set to **GitHub Actions** once.

`build.mjs` copies `site/` and lists every file with its hash in the service worker, so any change becomes a new version.

## Saved data

ribsies.github.io is shared with other apps, so keep every name specific to this one.

| Name | Where | What |
| --- | --- | --- |
| `wingspan-scorecard-v1` | localStorage | games and the game in progress |
| `wingspan-folds` | localStorage | which sections are open |
| `wingspan-scorecard-offline-*` | Cache Storage | the offline copy of the app |

## Art and fonts

The bird and icons are original. `site/fonts` holds Figtree and Yeseva One (SIL Open Font License).
