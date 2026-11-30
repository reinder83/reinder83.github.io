# reinder83 projects

Small browser projects, published at https://reinder83.github.io/.

- [Satisfactory Planner](https://reinder83.github.io/satisfactory-planner/): a production planner and progress notebook for Satisfactory.
- [Ferrite Frontier](https://reinder83.github.io/ferrite-frontier/): a compact factory-automation puzzle game.

This repository contains the generated public website and its GitHub Pages deployment workflow. Each project is built in its own repository and pushes its output into its own folder here; the root `index.html` is the landing page that links to them. Each project card on it is styled after its own app (colours, fonts, button style).

### downloads/

The `downloads/` folder holds files published by the apps' builds. The Ferrite Frontier Android build adds `downloads/ferrite-frontier.apk` and `downloads/ferrite-frontier.json` (for example `{"version":"1.0.18","versionCode":18,"built":"2026-12-01","bytes":4015370,"file":"ferrite-frontier.apk"}`). The landing page's "Download for Android" button links to the APK, and a small inline script reads the JSON to show the version and size (the line is hidden if the JSON is missing). Until the first build publishes the folder, the download link returns a 404.

---

## Satisfactory Planner

[Open the planner](https://reinder83.github.io/satisfactory-planner/)

Create a named save, choose your game settings and goals, and track factory construction, storage and phase progress. The calculator runs in your browser.

Your saves remain in browser storage on this device. Export backups regularly; clearing browser data removes them. Full-save exports can be transferred between the public site and the Docker edition. There is no automatic device synchronization.

For self-hosting, use the Docker image ghcr.io/reinder83/satisfactory-planner:latest, publish port 8080 and mount persistent storage at /data.
