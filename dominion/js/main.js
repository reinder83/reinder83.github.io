// Starts the app and switches between its pages: #choose, #game, #cards and #my-sets.
import { findCards } from './cards.js';
import { element } from './html.js';
import { startInstall } from './install.js';
import { GAME_SIZE, completeGame, suggestGame } from './picker.js';
import {
  changeState,
  isOwned,
  loadState,
  onSetsChangedElsewhere,
  onStateChange,
  saveState,
  state,
} from './state.js';
import { renderAllCards, startAllCards } from './views/all-cards.js';
import { renderChoose, startChoose } from './views/choose.js';
import { renderGame } from './views/game.js';
import { isFirstVisit, renderMySets } from './views/my-sets.js';

const PAGES = ['choose', 'game', 'cards', 'my-sets'];
const hasGame = () => state.game.cards.length === GAME_SIZE;

function currentPage() {
  const page = location.hash.slice(1);
  if (!PAGES.includes(page) || (page === 'game' && !hasGame())) return 'choose';
  return page;
}

function renderPage(page) {
  if (page === 'cards') renderAllCards();
  if (page === 'my-sets') renderMySets(handleSetsChange);
}

function openPage() {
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

// The game stays as it is as long as you own all of its cards.
function handleSetsChange() {
  const { cards, landscapes } = state.game;
  if (hasGame() && findCards([...cards, ...landscapes]).every(isOwned)) changeState();
  else suggestGame();
  renderPage(currentPage());
}

function start() {
  loadState();
  onStateChange(() => {
    completeGame();
    renderChoose();
    renderGame();
  });
  startChoose();
  startAllCards();
  startInstall();
  for (const id of ['players', 'game-players']) {
    element(id).onchange = ({ target }) => changeState({ players: Number(target.value) });
  }
  element('start').onclick = () => {
    location.hash = 'choose';
  };
  // A click next to a window closes it.
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('click', ({ target }) => target === dialog && dialog.close());
  }

  if (isFirstVisit()) {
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
