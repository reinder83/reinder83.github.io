// The button to install the app. Android asks the real question; an iPhone only has the share menu.
import { element } from './html.js';

const isInstalled = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const isApple = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export function startInstall() {
  let installPrompt = null;
  element('install-section').hidden = Boolean(isInstalled());

  addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
    element('install-help').textContent = '';
  });
  addEventListener('appinstalled', () => {
    element('install-section').hidden = true;
  });
  element('install').onclick = () => {
    if (installPrompt) {
      installPrompt.prompt();
      installPrompt = null;
      return;
    }
    element('install-help').textContent = isApple()
      ? 'Open deze pagina in Safari, tik op de deelknop en kies "Zet op beginscherm".'
      : 'Open deze pagina in Chrome, tik rechtsboven op het menu met de drie puntjes en kies "App installeren" of "Toevoegen aan startscherm".';
  };
}
