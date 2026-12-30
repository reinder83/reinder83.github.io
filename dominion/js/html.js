// Small pieces of the page that several views use.
import { t } from './language.js';
import { cardWikiPage, englishName } from './cards.js';
import { ICONS, SET_ICONS } from './data/icons.js';
import { BADGES, TYPES } from './data/texts.js';
import { ALL_SETS } from './my-sets.js';

export const element = (id) => document.getElementById(id);

export function create(tag, properties = {}, ...children) {
  const node = Object.assign(document.createElement(tag), properties);
  node.append(...children);
  return node;
}

// A button that can be on or off. Leave out isOn for an ordinary button.
export function createButton(text, onclick, isOn) {
  const button = create('button', { type: 'button', textContent: text, onclick });
  if (isOn !== undefined) button.setAttribute('aria-pressed', isOn);
  return button;
}

// Draws a group of buttons again, and keeps the keyboard focus on the same button.
export function replaceButtons(id, ...buttons) {
  const focused = [...element(id).children].indexOf(document.activeElement);
  element(id).replaceChildren(...buttons);
  if (focused >= 0) buttons[focused]?.focus();
}

const toCssName = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
export const cardAnchor = (card) => `card-${toCssName(card.id)}`;

const svg = (inside) =>
  `<svg viewBox="0 0 48 48" fill="currentColor" fill-rule="evenodd" aria-hidden="true">${inside}</svg>`;

// ---------- Colours and emblem of a card ----------

const TYPE_COLORS = {
  Treasure: '#dba92b',
  Victory: '#5b9440',
  Reaction: '#4a80c0',
  Duration: '#dd7b2a',
  Curse: '#7b4896',
  Ruins: '#80603f',
  Shelter: '#b04a30',
  Night: '#3d3d5c',
  Reserve: '#b3854a',
  Event: '#8a909c',
  Landmark: '#3f8068',
  Project: '#b35c45',
  Way: '#6d9fb8',
  Ally: '#b8994f',
  Trait: '#8f6399',
  Prophecy: '#3c7a92',
  Boon: '#d0a640',
  Hex: '#5c3a75',
  State: '#7a6a80',
  Artifact: '#a8793a',
  Action: '#a39a88',
};

// The frame has the colours of one or two types, as on the real cards.
export function frameStyle({ types }) {
  let colored = Object.keys(TYPE_COLORS).filter((type) => types.includes(type));
  // Grey only shows when an action is also worth points.
  if (colored.length > 1 && !colored.includes('Victory')) {
    colored = colored.filter((type) => type !== 'Action');
  }
  const [first = 'Action', second = first] = colored;
  return `--frame:${TYPE_COLORS[first]};--frame-end:${TYPE_COLORS[second]}`;
}

const LYING_TYPES = 'Event Landmark Project Way Ally Trait Prophecy Boon Hex State Artifact'.split(' ');
const TYPES_WITH_EMBLEM = 'Curse Ruins Shelter Attack Night Duration Reaction Treasure Victory'.split(' ');
const ROLES_WITH_EMBLEM = ['village', 'trash', 'draw', 'buy'];

export function emblem({ types, roles }) {
  if (types.some((type) => LYING_TYPES.includes(type))) return svg(ICONS.landscape);
  const type = TYPES_WITH_EMBLEM.find((name) => types.includes(name));
  const role = ROLES_WITH_EMBLEM.find((name) => roles.includes(name));
  return svg(ICONS[type?.toLowerCase() || role || 'action']);
}

// ---------- Labels ----------

export const setIcon = (set) => svg(SET_ICONS[set]);

const setNames = Object.fromEntries(ALL_SETS.map(({ id, en, nl }) => [id, t(en, nl)]));
export const setName = (set) => setNames[set];
export const setLabel = (set, extra = '') =>
  `<span class="set-label set-${set}">${svg(SET_ICONS[set])}${setName(set)}${extra}</span>`;

export const typeName = (type) => TYPES[type][0];
export const typeLabels = ({ types }) =>
  `<span class="types">${types
    .map((type) => `<i class="type-${type.toLowerCase()}">${typeName(type)}</i>`)
    .join('')}</span>`;

const hasPrice = (card) => card.cost !== undefined;
// A price of 0 only shows if there is no other price next to it.
const showsCoins = (card) => card.cost > 0 || (!card.debt && !card.potion);

export function priceIcons(card) {
  if (!hasPrice(card)) return '';
  return [
    showsCoins(card) && `<span class="coin">${card.cost}</span>`,
    card.debt && `<span class="coin debt" title="${t('Debt', 'schuld')}">${card.debt}</span>`,
    card.potion &&
      `<span class="coin potion" title="${t('Potion', 'toverdrank')}">${svg(SET_ICONS.alchemy)}</span>`,
  ]
    .filter(Boolean)
    .join('');
}

export function priceText(card) {
  if (!hasPrice(card)) return '';
  const parts = [
    showsCoins(card) && t(`$${card.cost}`, String(card.cost)),
    card.debt && `${card.debt} ${t('Debt', 'schuld')}`,
    card.potion && t('1 Potion', '1 toverdrank'),
  ];
  return `${t('Costs', 'Kost')} ${parts.filter(Boolean).join(t(' and ', ' en '))}`;
}

const WITHOUT_PLUS = ['worth', 'points', 'debt'];

function badge(kind, amount, extraClass) {
  const [singular, plural, icon] = BADGES[kind];
  let text;
  if (amount === 'varies') {
    text = kind === 'points' ? plural : `+ ${plural}`;
  } else {
    const sign = kind === 'suns' ? '-' : WITHOUT_PLUS.includes(kind) ? '' : '+';
    text = `${sign}${amount} ${Math.abs(amount) === 1 ? singular : plural}`;
  }
  return `<i class="badge-${kind}${extraClass}">${svg(ICONS[icon])}${text}</i>`;
}

function badgeRow(gives, label = '', extraClass = '') {
  if (!gives) return '';
  const badges = Object.entries(gives).flatMap(([kind, amounts]) =>
    [amounts].flat().map((amount) => badge(kind, amount, extraClass)),
  );
  return `<span class="badges">${label && `<em>${label}</em>`}${badges.join('')}</span>`;
}

export const badges = ({ gives = {} }) =>
  badgeRow(gives.now) +
  badgeRow(gives.maybe, t('possibly', 'mogelijk'), ' is-possible') +
  badgeRow(gives.later, t('next turn', 'volgende beurt'));

// ---------- Text ----------

export const detailList = ({ details }) =>
  details.length ? `<ul>${details.map((detail) => `<li>${detail}</li>`).join('')}</ul>` : '';

export const externalLink = (url, text) =>
  `<a class="wiki" href="${url}" target="_blank" rel="noopener">${text}</a>`;
export const wikiLink = (card) =>
  externalLink(cardWikiPage(card), t('See the real card', `Bekijk de echte kaart (${englishName(card)})`));

export const definitions = (rules) =>
  rules.map(([title, text]) => `<dt>${title}</dt><dd>${text}</dd>`).join('');
