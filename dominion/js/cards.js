// All cards of all sets, and small helpers to read them. A card in data/cards/ has these fields:
//   id         the English name, used everywhere in the code
//   name       the Dutch name, or the English one if there is no Dutch edition
//   cost, debt, potion   the price; cards that cannot be bought have no cost
//   edition    1 or 2 if the card is only in that edition
//   types      see TYPES in data/texts.js
//   roles      what it does for a game: village, draw, trash, buy, attack, points, money, defence
//   needs      extra piles or tokens, see PILES in setup.js and TOKENS in data/texts.js
//   heirloom, artifacts, splitPile   ids of the cards that come with it
//   gives      badges: now = always, maybe = sometimes or a choice, later = next turn
//   text, details   a short explanation, and special cases
import { ALL_SETS } from './my-sets.js';
import adventures from './data/cards/adventures.js';
import alchemy from './data/cards/alchemy.js';
import allies from './data/cards/allies.js';
import baseGame from './data/cards/base-game.js';
import cornucopia from './data/cards/cornucopia.js';
import darkAges from './data/cards/dark-ages.js';
import empires from './data/cards/empires.js';
import guilds from './data/cards/guilds.js';
import hinterlands from './data/cards/hinterlands.js';
import intrigue from './data/cards/intrigue.js';
import menagerie from './data/cards/menagerie.js';
import nocturne from './data/cards/nocturne.js';
import plunder from './data/cards/plunder.js';
import promo from './data/cards/promo.js';
import prosperity from './data/cards/prosperity.js';
import renaissance from './data/cards/renaissance.js';
import risingSun from './data/cards/rising-sun.js';
import seaside from './data/cards/seaside.js';

const CARDS_BY_SET = {
  'base-game': baseGame,
  intrigue,
  seaside,
  alchemy,
  prosperity,
  cornucopia,
  guilds,
  hinterlands,
  'dark-ages': darkAges,
  adventures,
  empires,
  nocturne,
  renaissance,
  menagerie,
  allies,
  plunder,
  'rising-sun': risingSun,
  promo,
};

const collect = (kind) =>
  ALL_SETS.flatMap(({ id: set }) =>
    CARDS_BY_SET[set][kind].map((card) => ({ roles: [], needs: [], details: [], ...card, set, kind })),
  );
export const KINGDOM_CARDS = collect('kingdom');
export const EXTRA_CARDS = collect('extra');
export const LANDSCAPES = collect('landscapes');
export const ALL_CARDS = [...KINGDOM_CARDS, ...EXTRA_CARDS, ...LANDSCAPES];

const cardsById = new Map(ALL_CARDS.map((card) => [card.id, card]));
export const findCard = (id) => cardsById.get(id);
export const findCards = (ids) => ids.map(findCard);

export const hasType = (card, type) => card.types.includes(type);
export const hasRole = (card, role) => card.roles.includes(role);
export const isKingdomCard = (card) => card.kind === 'kingdom';
export const totalCost = (card) => (card.cost || 0) + (card.debt || 0);
export const byName = (a, b) => a.name.localeCompare(b.name, 'nl');
export const byCost = (a, b) => totalCost(a) - totalCost(b) || byName(a, b);

const WIKI = 'https://wiki.dominionstrategy.com/index.php/';
export const wikiPage = (page) => WIKI + encodeURIComponent(page);
// A pile or card with two names, such as "Envious / Deluded", has a page under its first name.
export const englishName = (card) => card.id.split(' / ')[0];
export const cardWikiPage = (card) => wikiPage(englishName(card).replaceAll(' ', '_'));
