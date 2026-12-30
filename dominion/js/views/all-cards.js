// The page to browse and search all cards, and the window with one card.
import { language, t } from '../language.js';
import { ALL_CARDS, byCost, byName, englishName, findCard, hasType } from '../cards.js';
import {
  badges,
  create,
  createButton,
  detailList,
  element,
  emblem,
  frameStyle,
  priceIcons,
  priceText,
  setLabel,
  setName,
  typeLabels,
  typeName,
  wikiLink,
} from '../html.js';
import { ALL_SETS } from '../my-sets.js';
import { addToGame, canAddToGame } from '../picker.js';
import { isOwned } from '../state.js';

const MY_SETS = 'mine';
const SEARCH_DELAY = 120; // ms to wait for more typing

const simplify = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
const searchTexts = new Map(
  ALL_CARDS.map((card) => [
    card,
    simplify([card.name, card.dutchName, englishName(card), card.text, ...card.details].join(' ')),
  ]),
);

function findMatches() {
  const words = simplify(element('search').value.trim());
  const set = element('set-filter').value;
  const type = element('type-filter').value;
  // Copper, Silver and so on belong to every game, also without the base game.
  const isBasicCard = (card) => card.set === 'base-game' && card.kind === 'extra';
  const isInSet = (card) => !set || (set === MY_SETS ? isOwned(card) || isBasicCard(card) : card.set === set);
  const hasWordsInName = (card) => Number(simplify(card.name).includes(words));
  const order = element('sort').value === 'cost' ? byCost : byName;
  return ALL_CARDS.filter(
    (card) => isInSet(card) && (!type || hasType(card, type)) && searchTexts.get(card).includes(words),
  ).sort((a, b) => hasWordsInName(b) - hasWordsInName(a) || order(a, b));
}

const renderCard = (card) => `
  <button type="button" class="framed" style="${frameStyle(card)}" data-card="${card.id}">
    <b>${card.name}</b>${setLabel(card.set)}<span class="art">${emblem(card)}</span>${badges(card)}
    <span class="card-footer">${priceIcons(card)}${typeLabels(card)}</span>
  </button>`;

export function renderAllCards() {
  const matches = findMatches();
  element('count').textContent =
    matches.length === 1 ? t('1 card', '1 kaart') : t(`${matches.length} cards`, `${matches.length} kaarten`);
  element('card-grid').innerHTML = matches.map(renderCard).join('');
}

function showCard(card) {
  const edition = card.edition
    ? t(card.edition === 1 ? 'only 1st edition' : 'only 2nd edition', `alleen ${card.edition}e editie`)
    : '';
  const dialog = element('card-dialog');
  dialog.style.cssText = frameStyle(card);
  element('card-details').innerHTML = `
    <div class="art">${emblem(card)}</div>
    <div class="inside">
      <h2 id="card-name">${card.name}</h2>${setLabel(card.set)}${typeLabels(card)}
      <small>${[priceText(card), edition].filter(Boolean).join(' · ')}</small>
      ${badges(card)}<p>${card.text}</p>${detailList(card)}${wikiLink(card)}
    </div>`;

  const buttons = [createButton(t('Close', 'Sluit'), () => dialog.close())];
  if (canAddToGame(card)) {
    const add = createButton(t('Put in my game', 'Zet in mijn spel'), () => {
      const removed = addToGame(card);
      add.replaceWith(
        create('span', {
          textContent: t(`Added instead of ${removed.name}.`, `Toegevoegd in plaats van ${removed.name}.`),
        }),
      );
    });
    add.className = 'add';
    buttons.unshift(add);
  }
  element('dialog-buttons').replaceChildren(...buttons);
  dialog.showModal();
  dialog.scrollTop = 0;
}

export function startAllCards() {
  element('search').placeholder = t('Name or text', 'Naam of tekst');
  element('set-filter').replaceChildren(
    new Option(t('My sets', 'Mijn dozen'), MY_SETS),
    new Option(t('All sets', 'Alle dozen'), ''),
    ...ALL_SETS.map(({ id }) => new Option(setName(id), id)),
  );
  const types = [...new Set(ALL_CARDS.flatMap((card) => card.types))]
    .map((type) => [typeName(type), type])
    .sort(([a], [b]) => a.localeCompare(b, language));
  element('type-filter').replaceChildren(
    new Option(t('All types', 'Alle soorten'), ''),
    ...types.map(([name, type]) => new Option(name, type)),
  );
  for (const id of ['set-filter', 'type-filter', 'sort']) element(id).onchange = renderAllCards;

  let searchTimer;
  element('search').oninput = () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderAllCards, SEARCH_DELAY);
  };
  element('card-grid').onclick = ({ target }) => {
    const button = target.closest('button');
    if (button) showCard(findCard(button.dataset.card));
  };
}
