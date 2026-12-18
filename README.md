# laststickman

Website of Last Stickman: World Survival. Plain HTML, CSS and JavaScript, no build step.

- `index.html`, `site.css`, `site.js`: the home page.
- `style.css`: the legal pages only.
- Store links: fill in `data-ios` and `data-android` in `index.html`. An empty link shows "Coming soon" and the buttons change to "Get the game" by themselves.
- `media/`: real gameplay clips with posters (H.264, no sound). They load when they scroll into view.
- `img/art/`: artwork exported from the game. The strips hold the frames of one animation, or one item per cell.
- `fonts/`: Barlow and Barlow Condensed (SIL Open Font License 1.1).
- Legal pages: `privacy/index.html` and `terms/index.html`. Update the effective date after a change.
- `app-ads.txt` verifies the app in Google AdMob and must stay in the root.

Deploy: import this repository in Vercel and press Deploy. The settings are in `vercel.json`. Every push to `main` goes live.
