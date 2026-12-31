// The first page: choose sets, a kind of game and the number of players, and get 10 cards.
import { t } from '../language.js';
import { byCost, findCard, findCards } from '../cards.js';
import {
  badges,
  create,
  createButton,
  element,
  emblem,
  frameStyle,
  priceIcons,
  replaceButtons,
  setIcon,
  setLabel,
  setName,
  typeLabels,
} from '../html.js';
import {
  GAME_SIZE,
  STYLES,
  describeGame,
  hasLandscapes,
  suggestGame,
  swapCard,
  swapLandscape,
  toggleLandscapes,
} from '../picker.js';
import { PLAYERS } from '../share.js';
import { changeState, ownedSets, startGame, state } from '../state.js';

// Turns something in a list on or off.
const toggle = (items, item) =>
  items.includes(item) ? items.filter((other) => other !== item) : [...items, item];

function renderSets() {
  const buttons = ownedSets().map(({ id }) => {
    const button = createButton(
      setName(id),
      () => {
        state.skippedSets = toggle(state.skippedSets, id);
        suggestGame();
      },
      !state.skippedSets.includes(id),
    );
    button.insertAdjacentHTML('afterbegin', setIcon(id));
    return button;
  });
  replaceButtons('sets', ...buttons);
}

function chooseStyle(style) {
  state.style = style;
  if (style === 'attack') state.withAttacks = true;
  suggestGame();
}

function toggleAttacks() {
  state.withAttacks = !state.withAttacks;
  if (!state.withAttacks && state.style === 'attack') state.style = 'combo';
  suggestGame();
}

function renderStyles() {
  const styles = Object.entries(STYLES).map(([id, { name }]) =>
    createButton(name, () => chooseStyle(id), state.style === id),
  );
  replaceButtons('styles', ...styles);

  const options = [createButton(t('With Attacks', 'Met aanvallen'), toggleAttacks, state.withAttacks)];
  if (hasLandscapes()) {
    options.push(
      createButton(t('With landscape cards', 'Met liggende kaarten'), toggleLandscapes, state.withLandscapes),
    );
  }
  replaceButtons('style-options', ...options);
  element('landscape-hint').hidden = !hasLandscapes();
}

// The same buttons are on the page of the game.
export function renderPlayers(id) {
  const buttons = PLAYERS.map((players) =>
    createButton(String(players), () => changeState({ players }), state.players === players),
  );
  replaceButtons(id, ...buttons);
}

function renderCard(card, { isLocked = false, onLock, onSwap }) {
  const text = state.showTexts ? `<p>${card.text}</p>` : '';
  const item = create('li', { className: isLocked ? 'is-locked' : '' });
  item.style.cssText = frameStyle(card);
  item.innerHTML = `
    <div class="card-line">
      <span class="price">${priceIcons(card) || emblem(card)}</span>
      <div class="card-text"><b>${card.name}</b>${setLabel(card.set)}${typeLabels(card)}${badges(card)}${text}</div>
    </div>`;

  const buttons = create('div', { className: 'card-buttons' });
  if (onLock) {
    buttons.append(
      createButton(isLocked ? t('Held', 'Vastgehouden') : t('Hold', 'Vasthouden'), onLock, isLocked),
    );
    // Tapping the card itself does the same; the button is there for keyboards and screen readers.
    item.firstElementChild.onclick = onLock;
    item.classList.add('is-clickable');
  }
  const swapButton = createButton(t('Swap', 'Wissel'), onSwap);
  swapButton.setAttribute('aria-label', `${t('Swap', 'Wissel')} ${card.name}`);
  buttons.append(swapButton);
  item.append(buttons);
  return item;
}

function renderCards() {
  const { cards, landscapes } = state.game;
  const kingdom = findCards(cards)
    .sort(byCost)
    .map((card) =>
      renderCard(card, {
        isLocked: state.locked.includes(card.id),
        onLock: () => changeState({ locked: toggle(state.locked, card.id) }),
        onSwap: () => swapCard(card.id),
      }),
    );
  element('kingdom').replaceChildren(...kingdom);

  element('landscape-section').hidden = !landscapes.length;
  element('landscapes').replaceChildren(
    ...landscapes.map((id) => renderCard(findCard(id), { onSwap: () => swapLandscape(id) })),
  );
}

// ---------- Saved games ----------

function openSavedGame({ title: _, ...game }) {
  state.locked = [];
  startGame(game);
  element('result').scrollIntoView();
}

function renderSavedGames() {
  const items = state.savedGames.map((game, index) => {
    const open = create(
      'button',
      { type: 'button', className: 'open', onclick: () => openSavedGame(game) },
      create('b', { textContent: game.title }),
      create('small', {
        textContent: findCards(game.cards)
          .map((card) => card.name)
          .join(', '),
      }),
    );
    const remove = () => changeState({ savedGames: state.savedGames.filter((_, other) => other !== index) });
    return create(
      'li',
      {},
      open,
      createButton(t('Rename', 'Naam wijzigen'), () => askName(index)),
      createButton(t('Delete', 'Verwijder'), remove),
    );
  });
  const empty = create('li', {
    textContent: t(
      'Nothing saved yet. Tap Save at a game you like.',
      'Nog niets bewaard. Tik op Bewaar bij een spel dat je leuk vindt.',
    ),
  });
  element('saved-games').replaceChildren(...(items.length ? items : [empty]));
}

const NEW_GAME = -1;
let indexToName = NEW_GAME;

function askName(index) {
  indexToName = index;
  const isNew = index === NEW_GAME;
  element('name-title').textContent = isNew ? t('Save game', 'Spel bewaren') : t('Rename', 'Naam wijzigen');
  element('name').value = isNew ? describeGame().title : state.savedGames[index].title;
  element('name-dialog').showModal();
  element('name').select();
}

function saveName(event) {
  event.preventDefault();
  const title = element('name').value.trim();
  if (!title) return;
  const savedGames =
    indexToName === NEW_GAME
      ? [{ title, ...state.game }, ...state.savedGames]
      : state.savedGames.map((game, index) => (index === indexToName ? { ...game, title } : game));
  element('name-dialog').close();
  changeState({ savedGames });
}

// ---------- Page ----------

export function renderChoose() {
  renderSets();
  renderStyles();
  renderPlayers('players');

  const isComplete = state.game.cards.length === GAME_SIZE;
  element('too-few').hidden = isComplete;
  element('result').hidden = !isComplete;
  element('play').disabled = element('save').disabled = !isComplete;

  const { title, why, saved } = describeGame();
  element('title').textContent = title;
  element('why').textContent = why;
  element('save').textContent = saved ? t('Saved', 'Bewaard') : t('Save', 'Bewaar');
  replaceButtons(
    'text-option',
    createButton(
      t('Card explanations', 'Uitleg bij kaarten'),
      () => changeState({ showTexts: !state.showTexts }),
      state.showTexts,
    ),
  );
  renderCards();
  renderSavedGames();
}

export function startChoose() {
  element('suggest').onclick = () => {
    suggestGame();
    element('result').scrollIntoView();
  };
  element('save').onclick = () => {
    const { saved } = describeGame();
    askName(saved ? state.savedGames.indexOf(saved) : NEW_GAME);
  };
  element('play').onclick = () => {
    location.hash = 'game';
  };
  element('name-form').onsubmit = saveName;
  element('name-cancel').onclick = () => element('name-dialog').close();
}
