# reinder83.github.io

My personal page at https://reinder83.github.io/. My games and tools are now made as **LostGear Studios** and live at https://lostgearstudios.com:

- [Ferrite Frontier](https://lostgearstudios.com/ferrite-frontier/): a compact factory-automation puzzle game.
- [Satisfactory Planner](https://lostgearstudios.com/satisfactory-planner/): a production planner and progress notebook for Satisfactory.

Both used to be published here (until December 2026). What is left of them:

- `ferrite-frontier/` and `satisfactory-planner/` only hold a page that moves visitors to the new address. Browsers keep saves per address, so `handover.js` first takes this address's browser storage along (localStorage and the planner's IndexedDB workspace), packed into the address fragment, to `lostgearstudios.com/import.html`. That page adds only what the new address does not have yet. Nothing is deleted here.
- `404.html` does the same for any deeper old link (`/ferrite-frontier/privacy.html`, `/downloads/ferrite-frontier.apk`, ...).

`dominion/` is a Dutch card chooser for the card game Dominion, copied here from a private repository.

`dominion/box-maker/` makes 3D-printable storage boxes for Dominion cards (Dutch and English), also copied from there. Its design is a remix under CC BY-NC-SA 4.0; the page names the original makers.

The Pages workflow publishes `index.html`, `404.html`, `handover.js` and those four folders.

`dominion-kaarten/` and `dominion-box-maker/` only send visitors of the old addresses to the new ones.
