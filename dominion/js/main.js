// Starts the app and switches between its pages: #choose, #game, #cards and #my-sets.
import { findCards } from './cards.js';
import { element } from './html.js';
import { startInstall } from './install.js';
import { language, rememberLanguage, showLanguage, startLanguageButtons, t } from './language.js';
import { GAME_SIZE, completeGame, suggestGame } from './picker.js';
import { isGameLink, readGameLink } from './share.js';
import {
  changeState,
  isOwned,
  loadState,
  onSetsChangedElsewhere,
  onStateChange,
  saveState,
  startGame,
  state,
} from './state.js';
import { renderAllCards, startAllCards } from './views/all-cards.js';
import { renderChoose, startChoose } from './views/choose.js';
import { renderGame, startSharing } from './views/game.js';
import { isFirstVisit, renderMySets } from './views/my-sets.js';

const PAGES = ['choose', 'game', 'cards', 'my-sets'];
const hasGame = () => state.game.cards.length === GAME_SIZE;

function currentPage() {
  const page = location.hash.slice(1);
  if (!PAGES.includes(page) || (page === 'game' && !hasGame())) return 'choose';
  return page;
}

// Someone sent a game: show it, and leave a short address behind.
function openGameLink() {
  const shared = readGameLink(location.hash);
  element('bad-link').hidden = Boolean(shared);
  if (shared) {
    Object.assign(state, { players: shared.players, locked: [] });
    startGame(shared.game);
  }
  history.replaceState(null, '', shared ? '#game' : '#choose');
}

function renderPage(page) {
  if (page === 'cards') renderAllCards();
  if (page === 'my-sets') renderMySets(handleSetsChange);
}

function openPage() {
  element('bad-link').hidden = true;
  if (isGameLink(location.hash)) openGameLink();
  const page = currentPage();
  document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close());
  for (const other of PAGES) element(`page-${other}`).hidden = other !== page;
  for (const tab of document.querySelectorAll('#nav a')) {
    if (tab.hash === `#${page}`) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  // Leaving the question about your sets counts as an answer.
  if (page !== 'my-sets' && !element('start-bar').hidden) {
    element('start-bar').hidden = true;
    state.hasBeenAsked = true;
    saveState();
  }
  element('choose-bar').hidden = page !== 'choose';
  document.body.classList.toggle('has-bar', page === 'choose' || !element('start-bar').hidden);
  renderPage(page);
  scrollTo(0, 0);
}

// The game stays as it is as long as you own all of its cards, or if someone shared it with you.
function handleSetsChange() {
  const { cards, landscapes, isShared } = state.game;
  if (hasGame() && (isShared || findCards([...cards, ...landscapes]).every(isOwned))) changeState();
  else suggestGame();
  renderPage(currentPage());
}

// Most texts are chosen while the scripts load, so the page starts again in the new language.
function restartInNewLanguage() {
  const url = new URL(location);
  url.searchParams.set('lang', language);
  history.replaceState(null, '', url);
  location.reload();
}

function startLanguage() {
  rememberLanguage();
  showLanguage(language);
  startLanguageButtons(restartInNewLanguage);
  document.title = t('Dominion card chooser', 'Dominion kaartkiezer');
  // The language is remembered now, so it can leave the address.
  const url = new URL(location);
  url.searchParams.delete('lang');
  history.replaceState(null, '', url);
}

function start() {
  loadState();
  startLanguage();
  onStateChange(() => {
    completeGame();
    renderChoose();
    renderGame();
  });
  startChoose();
  startAllCards();
  startInstall();
  startSharing();
  element('start').onclick = () => {
    location.hash = 'choose';
  };
  // A click next to a window closes it.
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('click', ({ target }) => target === dialog && dialog.close());
  }

  // Someone who opens a shared game wants to see that game first; the question about sets can wait.
  const opensGame = isGameLink(location.hash) || currentPage() === 'game';
  if (isFirstVisit() && !opensGame) {
    element('start-bar').hidden = false;
    history.replaceState(null, '', '#my-sets');
  }
  if (hasGame()) changeState();
  else suggestGame();
  openPage();
  addEventListener('hashchange', openPage);
  onSetsChangedElsewhere(handleSetsChange);
  navigator.serviceWorker?.register('sw.js').catch(() => {}); // only for use without internet
}

start();
