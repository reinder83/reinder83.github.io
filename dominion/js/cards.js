// All cards of all sets, and small helpers to read them. A card in data/cards/ has these fields:
//   id         the English name, used everywhere in the code
//   name       the Dutch name, or the English one if there is no Dutch edition. In English this is the id
//   cost, debt, potion   the price; cards that cannot be bought have no cost
//   edition    1 or 2 if the card is only in that edition
//   types      see TYPES in data/texts.js
//   roles      what it does for a game: village, draw, trash, buy, attack, points, money, defence
//   needs      extra piles or tokens, see PILES in setup.js and TOKENS in data/texts.js
//   heirloom, artifacts, splitPile   ids of the cards that come with it
//   gives      badges: now = always, maybe = sometimes or a choice, later = next turn
//   overpay    true if you can pay more than the price
//   text, details   a short explanation, and special cases. data/cards/en/ has them in English,
//              as a list with the text first
import { language } from './language.js';
import { ALL_SETS } from './my-sets.js';
import adventures from './data/cards/adventures.js';
import adventuresTexts from './data/cards/en/adventures.js';
import alchemy from './data/cards/alchemy.js';
import alchemyTexts from './data/cards/en/alchemy.js';
import allies from './data/cards/allies.js';
import alliesTexts from './data/cards/en/allies.js';
import baseGame from './data/cards/base-game.js';
import baseGameTexts from './data/cards/en/base-game.js';
import cornucopia from './data/cards/cornucopia.js';
import cornucopiaTexts from './data/cards/en/cornucopia.js';
import darkAges from './data/cards/dark-ages.js';
import darkAgesTexts from './data/cards/en/dark-ages.js';
import empires from './data/cards/empires.js';
import empiresTexts from './data/cards/en/empires.js';
import guilds from './data/cards/guilds.js';
import guildsTexts from './data/cards/en/guilds.js';
import hinterlands from './data/cards/hinterlands.js';
import hinterlandsTexts from './data/cards/en/hinterlands.js';
import intrigue from './data/cards/intrigue.js';
import intrigueTexts from './data/cards/en/intrigue.js';
import menagerie from './data/cards/menagerie.js';
import menagerieTexts from './data/cards/en/menagerie.js';
import nocturne from './data/cards/nocturne.js';
import nocturneTexts from './data/cards/en/nocturne.js';
import plunder from './data/cards/plunder.js';
import plunderTexts from './data/cards/en/plunder.js';
import promo from './data/cards/promo.js';
import promoTexts from './data/cards/en/promo.js';
import prosperity from './data/cards/prosperity.js';
import prosperityTexts from './data/cards/en/prosperity.js';
import renaissance from './data/cards/renaissance.js';
import renaissanceTexts from './data/cards/en/renaissance.js';
import risingSun from './data/cards/rising-sun.js';
import risingSunTexts from './data/cards/en/rising-sun.js';
import seaside from './data/cards/seaside.js';
import seasideTexts from './data/cards/en/seaside.js';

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

const ENGLISH_TEXTS_BY_SET = {
  'base-game': baseGameTexts,
  intrigue: intrigueTexts,
  seaside: seasideTexts,
  alchemy: alchemyTexts,
  prosperity: prosperityTexts,
  cornucopia: cornucopiaTexts,
  guilds: guildsTexts,
  hinterlands: hinterlandsTexts,
  'dark-ages': darkAgesTexts,
  adventures: adventuresTexts,
  empires: empiresTexts,
  nocturne: nocturneTexts,
  renaissance: renaissanceTexts,
  menagerie: menagerieTexts,
  allies: alliesTexts,
  plunder: plunderTexts,
  'rising-sun': risingSunTexts,
  promo: promoTexts,
};

function translate(card, set) {
  const dutchName = card.name;
  if (language === 'nl') return { ...card, dutchName };
  const [text, ...details] = ENGLISH_TEXTS_BY_SET[set][card.id];
  return { ...card, name: card.id, dutchName, text, details };
}

const collect = (kind) =>
  ALL_SETS.flatMap(({ id: set }) =>
    CARDS_BY_SET[set][kind].map((card) => ({
      roles: [],
      needs: [],
      details: [],
      ...translate(card, set),
      set,
      kind,
    })),
  );
export const KINGDOM_CARDS = collect('kingdom');
export const EXTRA_CARDS = collect('extra');
export const LANDSCAPES = collect('landscapes');
export const ALL_CARDS = [...KINGDOM_CARDS, ...EXTRA_CARDS, ...LANDSCAPES];

const cardsById = new Map(ALL_CARDS.map((card) => [card.id, card]));
export const findCard = (id) => cardsById.get(id);
// A card's name for in an address: "Way of the Mouse" is way-of-the-mouse.
export const cardSlug = ({ id }) =>
  id
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const cardsBySlug = new Map(ALL_CARDS.map((card) => [cardSlug(card), card]));
export const findCardBySlug = (slug) => cardsBySlug.get(slug);
export const findCards = (ids) => ids.map(findCard);

export const hasType = (card, type) => card.types.includes(type);
export const hasRole = (card, role) => card.roles.includes(role);
export const isKingdomCard = (card) => card.kind === 'kingdom';
export const totalCost = (card) => (card.cost || 0) + (card.debt || 0);
export const byName = (a, b) => a.name.localeCompare(b.name, language);
export const byCost = (a, b) => totalCost(a) - totalCost(b) || byName(a, b);

const WIKI = 'https://wiki.dominionstrategy.com/index.php/';
export const wikiPage = (page) => WIKI + encodeURIComponent(page);
// A pile or card with two names, such as "Envious / Deluded", has a page under its first name.
export const englishName = (card) => card.id.split(' / ')[0];
export const cardWikiPage = (card) => wikiPage(englishName(card).replaceAll(' ', '_'));
