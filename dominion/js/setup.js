// Works out what a game needs: the piles, tokens and mats to put ready.
import { EXTRA_CARDS, findCard, findCards, hasType } from './cards.js';
import { CHOICES } from './choices.js';
import { TOKENS } from './data/texts.js';
import { cardsInGame } from './picker.js';
import { state } from './state.js';

const isPlayedWithSet = (set) => findCards(state.game.cards).some((card) => card.set === set);
export const canUseShelters = () => isPlayedWithSet('dark-ages');
export const canUseColonies = () => isPlayedWithSet('prosperity');
export const usesShelters = () => state.game.shelters && canUseShelters();
export const usesColonies = () => state.game.colonies && canUseColonies();

const extraCardsOfType = (type) => EXTRA_CARDS.filter((card) => card.types[0] === type).map(({ id }) => id);

// Extra piles that a card can need. describe: gets the number of players. needs: other piles that come along.
export const PILES = {
  curses: { cards: ['Curse'], describe: (players) => `${(players - 1) * 10} Vloeken` },
  ruins: {
    cards: ['Ruins'],
    describe: (players) => `${(players - 1) * 10} Ruïnes, geschud, bovenste open`,
  },
  spoils: { cards: ['Spoils'], describe: () => 'De stapel Buit, naast de voorraad' },
  madmen: { cards: ['Madman'], describe: () => 'De Krankzinnigen, naast de voorraad' },
  mercenaries: { cards: ['Mercenary'], describe: () => 'De Huurlingen, naast de voorraad' },
  potions: { cards: ['Potion'], describe: () => 'De stapel Toverdranken, in de voorraad' },
  prizes: {
    cards: ['Bag of Gold', 'Diadem', 'Followers', 'Princess', 'Trusty Steed'],
    needs: ['curses'],
    describe: () => 'De 5 Prijzen, naast de voorraad',
  },
  rewards: {
    cards: ['Coronet', 'Courser', 'Demesne', 'Housecarl', 'Huge Turnip', 'Renown'],
    describe: (players) => `De 6 Beloningen, ${players === 2 ? '1 van elk' : '2 van elk'}, naast de voorraad`,
  },
  'page-line': {
    cards: ['Treasure Hunter', 'Warrior', 'Hero', 'Champion'],
    describe: () => 'Roofridder, Krijger, Held en Kampioen, naast de voorraad',
  },
  'peasant-line': {
    cards: ['Soldier', 'Fugitive', 'Disciple', 'Teacher'],
    describe: () => 'Landknecht, Vluchteling, Leerknecht en Leermeester, naast de voorraad',
  },
  boons: {
    cards: extraCardsOfType('Boon'),
    needs: ['wisps'],
    describe: () => 'De 12 Gunsten, geschud en gedekt',
  },
  hexes: {
    cards: [...extraCardsOfType('Hex'), 'Envious / Deluded', 'Miserable / Twice Miserable'],
    needs: ['curses'],
    describe: () => 'De 12 Spreuken, geschud en gedekt, met de kaarten Jaloers/Misleid en Ellendig',
  },
  wisps: { cards: ["Will-o'-Wisp"], describe: () => 'De Dwaallichten, naast de voorraad' },
  imps: { cards: ['Imp'], describe: () => 'De Duiveltjes, naast de voorraad' },
  ghosts: { cards: ['Ghost'], describe: () => 'De Geesten, naast de voorraad' },
  wishes: { cards: ['Wish'], describe: () => 'De Wensen, naast de voorraad' },
  bats: { cards: ['Bat'], describe: () => 'De Vleermuizen, naast de voorraad' },
  zombies: {
    cards: ['Zombie Apprentice', 'Zombie Mason', 'Zombie Spy'],
    describe: () => 'De 3 Zombies, open bij de vernietigde kaarten',
  },
  'lost-in-the-woods': { cards: ['Lost in the Woods'], describe: () => 'De kaart Verdwaald in het Bos' },
  horses: { cards: ['Horse'], describe: () => 'De Paarden, naast de voorraad' },
  loot: {
    cards: ['Loot'],
    describe: () => 'De Buit van Plunderen, geschud en gedekt, naast de voorraad',
  },
};

// Something special to put ready for one card. Gets the number of players.
const CARD_SETUP = {
  Rats: () => 'Alle 20 Ratten.',
  Knights: () => 'De 10 Ridders, geschud. Alleen de bovenste ligt open.',
  Island: () => 'Voor iedereen het speelbord van Eiland.',
  'Native Village': () => 'Voor iedereen het speelbord van Inheems Dorp.',
  'Pirate Ship': () => 'Voor iedereen het speelbord van Piratenschip, en de muntfiches.',
  Embargo: () => 'De embargofiches.',
  'Trade Route': () => 'Op elke stapel overwinningskaarten 1 fiche, en het handelsroutetableau.',
  Baker: () => 'Iedereen begint met 1 geldkist (voor Bakker).',
  Castles: (players) =>
    players === 2
      ? 'Van elk Kasteel 1: 8 kaarten, op volgorde van prijs, de goedkoopste boven.'
      : 'Alle 12 Kastelen op volgorde van prijs, de goedkoopste boven.',
  Port: () => 'Alle 12 Zeehavens.',
  Druid: () => 'Voor Druïde: 3 Gunsten open naast de voorraad.',
  Importer: () => 'Iedereen krijgt 4 diensten extra (voor Importeur).',
  'Black Market': () =>
    'De Black Market-stapel: van een aantal koninkrijkkaarten die niet meedoen telkens 1 kaart, geschud.',
  Tax: () => 'Op elke stapel in de voorraad 1 schuld (voor Belasting).',
  Aqueduct: () => '8 puntenfiches op Zilver en 8 op Goud (voor Aquaduct).',
  'Defiled Shrine': () => '2 puntenfiches op elke actiestapel die niet Verzamel is (voor Geschonden Altaar).',
};
for (const id of ['Arena', 'Basilica', 'Baths', 'Battlefield', 'Colonnade', 'Labyrinth']) {
  CARD_SETUP[id] = (players) => `${players * 6} puntenfiches op ${findCard(id).name}.`;
}
const SUNS = { 2: 5, 3: 8, 4: 10, 5: 12, 6: 13 }; // on the Prophecy, for each number of players

const names = (cards) => cards.map((card) => card.name);
const joinNames = (cards) => names(cards).join(' en ');

// Which piles and tokens this game needs, with the names of the cards that ask for them.
export function neededParts(cards = cardsInGame()) {
  const parts = new Map();
  const add = (part, card) => {
    if (!parts.has(part)) parts.set(part, new Set());
    parts.get(part).add(card.name);
    PILES[part]?.needs?.forEach((other) => add(other, card));
  };
  for (const card of cards) {
    card.needs.forEach((part) => add(part, card));
    if (card.potion) add('potions', card);
  }
  return [...parts].map(([part, askedBy]) => ({ part, askedBy: [...askedBy] }));
}

// The cards that lie next to the ten piles in this game.
export function extraCards() {
  const { cards, picks } = state.game;
  const inGame = cardsInGame();
  const ids = [
    ...Object.values(picks).filter((id) => !cards.includes(id)),
    ...neededParts().flatMap(({ part }) => PILES[part]?.cards || []),
    ...inGame.flatMap(({ heirloom, artifacts = [], splitPile = [] }) => [
      ...(heirloom ? [heirloom] : []),
      ...artifacts,
      ...splitPile,
    ]),
    ...(usesShelters() ? ['Hovel', 'Necropolis', 'Overgrown Estate'] : []),
    ...(usesColonies() ? ['Colony', 'Platinum'] : []),
  ];
  return findCards([...new Set(ids)]);
}

function basicPiles(players) {
  const victoryCards = players === 2 ? 8 : 12;
  const provinces = players <= 4 ? victoryCards : players * 3;
  const piles = [
    `${provinces} Provincies, ${victoryCards} Hertogdommen en ${victoryCards} Landgoederen.`,
    'Koper, Zilver en Goud.',
  ];
  if (usesColonies()) piles.push(`${victoryCards} Kolonies en de stapel Platina.`);
  return piles;
}

function choiceSteps(cards) {
  const { picks } = state.game;
  return cards
    .filter((card) => CHOICES[card.id])
    .map((card) =>
      picks[card.id]
        ? CHOICES[card.id].describe(findCard(picks[card.id]).name)
        : `Kies zelf een kaart bij ${card.name}: er is geen passende in jullie dozen.`,
    );
}

function victoryPileStep(players) {
  const { cards, picks } = state.game;
  const extraPiles = Object.entries(picks)
    .filter(([id]) => CHOICES[id].place === 'supply')
    .map(([, pick]) => pick);
  const victory = findCards([...cards, ...extraPiles]).filter(
    (card) => hasType(card, 'Victory') && card.id !== 'Castles',
  );
  if (!victory.length) return [];
  return [`${players === 2 ? 8 : 12} kaarten van ${joinNames(victory)}. Van de andere stapels 10.`];
}

function landscapeSteps(players) {
  const landscapes = findCards(state.game.landscapes);
  const prophecies = landscapes.filter((card) => hasType(card, 'Prophecy'));
  const others = landscapes.filter((card) => !hasType(card, 'Prophecy') && !hasType(card, 'Ally'));
  const steps = prophecies.map((card) => `${SUNS[players]} zonfiches op de Profetie ${card.name}.`);
  if (others.length) steps.push(`Naast de voorraad: ${joinNames(others)}.`);
  if (others.some((card) => hasType(card, 'Project'))) {
    steps.push('Voor iedereen 2 blokjes, voor de projecten.');
  }
  return steps;
}

function startingDeck(cards) {
  const heirlooms = findCards(cards.filter((card) => card.heirloom).map((card) => card.heirloom));
  const treasures = [`${7 - heirlooms.length} Koper`, ...names(heirlooms)].join(', ');
  return usesShelters()
    ? `Iedereen begint met ${treasures}, Hutje, Necropolis en Verwilderd Landgoed.`
    : `Iedereen begint met ${treasures} en 3 Landgoederen.`;
}

// Everything to do before the game starts, as a list of sentences.
export function setupSteps() {
  const { players } = state;
  const cards = cardsInGame();
  const parts = neededParts();
  const piles = parts.filter(({ part }) => PILES[part]);
  const tokens = parts.filter(({ part }) => TOKENS[part]);
  return [
    ...basicPiles(players),
    ...piles.map(({ part, askedBy }) => `${PILES[part].describe(players)} (voor ${askedBy.join(', ')}).`),
    ...(piles.some(({ part }) => part === 'curses')
      ? []
      : ['Vloeken kunnen in de doos blijven: geen kaart deelt ze uit.']),
    ...choiceSteps(cards),
    ...victoryPileStep(players),
    ...cards.filter((card) => CARD_SETUP[card.id]).map((card) => CARD_SETUP[card.id](players)),
    ...cards
      .filter((card) => card.artifacts)
      .map((card) => `${joinNames(findCards(card.artifacts))}, naast de voorraad (voor ${card.name}).`),
    ...landscapeSteps(players),
    ...tokens.map(({ part }) => TOKENS[part].ready),
    ...(players > 4
      ? ['Met 5 of 6 spelers heb je extra Koper en Provincies nodig, bijvoorbeeld uit een tweede doos.']
      : []),
    startingDeck(cards),
  ];
}
