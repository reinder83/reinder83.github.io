// Works out what a game needs: the piles, tokens and mats to put ready.
import { t } from './language.js';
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
  curses: {
    cards: ['Curse'],
    describe: (players) => t(`${(players - 1) * 10} Curses`, `${(players - 1) * 10} Vloeken`),
  },
  ruins: {
    cards: ['Ruins'],
    describe: (players) =>
      t(
        `${(players - 1) * 10} Ruins, shuffled, top card face up`,
        `${(players - 1) * 10} Ruïnes, geschud, bovenste open`,
      ),
  },
  spoils: {
    cards: ['Spoils'],
    describe: () => t('The Spoils pile, next to the Supply', 'De stapel Buit, naast de voorraad'),
  },
  madmen: {
    cards: ['Madman'],
    describe: () => t('The Madmen, next to the Supply', 'De Krankzinnigen, naast de voorraad'),
  },
  mercenaries: {
    cards: ['Mercenary'],
    describe: () => t('The Mercenaries, next to the Supply', 'De Huurlingen, naast de voorraad'),
  },
  potions: {
    cards: ['Potion'],
    describe: () => t('The Potion pile, in the Supply', 'De stapel Toverdranken, in de voorraad'),
  },
  prizes: {
    cards: ['Bag of Gold', 'Diadem', 'Followers', 'Princess', 'Trusty Steed'],
    needs: ['curses'],
    describe: () => t('The 5 Prizes, next to the Supply', 'De 5 Prijzen, naast de voorraad'),
  },
  rewards: {
    cards: ['Coronet', 'Courser', 'Demesne', 'Housecarl', 'Huge Turnip', 'Renown'],
    describe: (players) =>
      t(
        `The 6 Rewards, ${players === 2 ? 1 : 2} of each, next to the Supply`,
        `De 6 Beloningen, ${players === 2 ? 1 : 2} van elk, naast de voorraad`,
      ),
  },
  'page-line': {
    cards: ['Treasure Hunter', 'Warrior', 'Hero', 'Champion'],
    describe: () =>
      t(
        'Treasure Hunter, Warrior, Hero and Champion, next to the Supply',
        'Roofridder, Krijger, Held en Kampioen, naast de voorraad',
      ),
  },
  'peasant-line': {
    cards: ['Soldier', 'Fugitive', 'Disciple', 'Teacher'],
    describe: () =>
      t(
        'Soldier, Fugitive, Disciple and Teacher, next to the Supply',
        'Landknecht, Vluchteling, Leerknecht en Leermeester, naast de voorraad',
      ),
  },
  boons: {
    cards: extraCardsOfType('Boon'),
    needs: ['wisps'],
    describe: () => t('The 12 Boons, shuffled and face down', 'De 12 Gunsten, geschud en gedekt'),
  },
  hexes: {
    cards: [...extraCardsOfType('Hex'), 'Envious / Deluded', 'Miserable / Twice Miserable'],
    needs: ['curses'],
    describe: () =>
      t(
        'The 12 Hexes, shuffled and face down, with the cards Envious/Deluded and Miserable',
        'De 12 Spreuken, geschud en gedekt, met de kaarten Jaloers/Misleid en Ellendig',
      ),
  },
  wisps: {
    cards: ["Will-o'-Wisp"],
    describe: () => t("The Will-o'-Wisps, next to the Supply", 'De Dwaallichten, naast de voorraad'),
  },
  imps: {
    cards: ['Imp'],
    describe: () => t('The Imps, next to the Supply', 'De Duiveltjes, naast de voorraad'),
  },
  ghosts: {
    cards: ['Ghost'],
    describe: () => t('The Ghosts, next to the Supply', 'De Geesten, naast de voorraad'),
  },
  wishes: {
    cards: ['Wish'],
    describe: () => t('The Wishes, next to the Supply', 'De Wensen, naast de voorraad'),
  },
  bats: {
    cards: ['Bat'],
    describe: () => t('The Bats, next to the Supply', 'De Vleermuizen, naast de voorraad'),
  },
  zombies: {
    cards: ['Zombie Apprentice', 'Zombie Mason', 'Zombie Spy'],
    describe: () => t('The 3 Zombies, face up in the trash', 'De 3 Zombies, open bij de vernietigde kaarten'),
  },
  'lost-in-the-woods': {
    cards: ['Lost in the Woods'],
    describe: () => t('The card Lost in the Woods', 'De kaart Verdwaald in het Bos'),
  },
  horses: {
    cards: ['Horse'],
    describe: () => t('The Horses, next to the Supply', 'De Paarden, naast de voorraad'),
  },
  loot: {
    cards: ['Loot'],
    describe: () =>
      t(
        'The Loot from Plunder, shuffled and face down, next to the Supply',
        'De Buit van Plunderen, geschud en gedekt, naast de voorraad',
      ),
  },
};

// Something special to put ready for one card. Gets the number of players.
const CARD_SETUP = {
  Rats: () => t('All 20 Rats.', 'Alle 20 Ratten.'),
  Knights: () =>
    t(
      'The 10 Knights, shuffled. Only the top one is face up.',
      'De 10 Ridders, geschud. Alleen de bovenste ligt open.',
    ),
  Island: () => t('An Island mat for everyone.', 'Voor iedereen het speelbord van Eiland.'),
  'Native Village': () =>
    t('A Native Village mat for everyone.', 'Voor iedereen het speelbord van Inheems Dorp.'),
  'Pirate Ship': () =>
    t(
      'A Pirate Ship mat for everyone, and the coin tokens.',
      'Voor iedereen het speelbord van Piratenschip, en de muntfiches.',
    ),
  Embargo: () => t('The Embargo tokens.', 'De embargofiches.'),
  'Trade Route': () =>
    t(
      '1 token on every Victory pile, and the Trade Route mat.',
      'Op elke stapel overwinningskaarten 1 fiche, en het handelsroutetableau.',
    ),
  Baker: () =>
    t('Everyone starts with 1 Coffers (for Baker).', 'Iedereen begint met 1 geldkist (voor Bakker).'),
  Castles: (players) =>
    players === 2
      ? t(
          '1 of each Castle: 8 cards, in order of price, the cheapest on top.',
          'Van elk Kasteel 1: 8 kaarten, op volgorde van prijs, de goedkoopste boven.',
        )
      : t(
          'All 12 Castles in order of price, the cheapest on top.',
          'Alle 12 Kastelen op volgorde van prijs, de goedkoopste boven.',
        ),
  Port: () => t('All 12 Ports.', 'Alle 12 Zeehavens.'),
  Druid: () =>
    t('For Druid: 3 Boons face up next to the Supply.', 'Voor Druïde: 3 Gunsten open naast de voorraad.'),
  Importer: () =>
    t('Everyone gets 4 extra Favors (for Importer).', 'Iedereen krijgt 4 diensten extra (voor Importeur).'),
  'Black Market': () =>
    t(
      'The Black Market deck: 1 card each of a number of Kingdom cards that do not take part, shuffled.',
      'De Black Market-stapel: van een aantal koninkrijkkaarten die niet meedoen telkens 1 kaart, geschud.',
    ),
  Tax: () =>
    t(
      '1 Debt on every pile in the Supply (for Tax).',
      'Op elke stapel in de voorraad 1 schuld (voor Belasting).',
    ),
  Aqueduct: () =>
    t(
      '8 VP tokens on Silver and 8 on Gold (for Aqueduct).',
      '8 puntenfiches op Zilver en 8 op Goud (voor Aquaduct).',
    ),
  'Defiled Shrine': () =>
    t(
      '2 VP tokens on every Action pile that is not a Gathering pile (for Defiled Shrine).',
      '2 puntenfiches op elke actiestapel die niet Verzamel is (voor Geschonden Altaar).',
    ),
};
for (const id of ['Arena', 'Basilica', 'Baths', 'Battlefield', 'Colonnade', 'Labyrinth']) {
  CARD_SETUP[id] = (players) =>
    t(
      `${players * 6} VP tokens on ${findCard(id).name}.`,
      `${players * 6} puntenfiches op ${findCard(id).name}.`,
    );
}
const SUNS = { 2: 5, 3: 8, 4: 10, 5: 12, 6: 13 }; // on the Prophecy, for each number of players

const names = (cards) => cards.map((card) => card.name);
const joinNames = (cards) => names(cards).join(t(' and ', ' en '));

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
    t(
      `${provinces} Provinces, ${victoryCards} Duchies and ${victoryCards} Estates.`,
      `${provinces} Provincies, ${victoryCards} Hertogdommen en ${victoryCards} Landgoederen.`,
    ),
    t('Copper, Silver and Gold.', 'Koper, Zilver en Goud.'),
  ];
  if (usesColonies())
    piles.push(
      t(`${victoryCards} Colonies and the Platinum pile.`, `${victoryCards} Kolonies en de stapel Platina.`),
    );
  return piles;
}

function choiceSteps(cards) {
  const { picks } = state.game;
  return cards
    .filter((card) => CHOICES[card.id])
    .map((card) =>
      picks[card.id]
        ? CHOICES[card.id].describe(findCard(picks[card.id]).name)
        : t(
            `Choose a card for ${card.name} yourself: there is no suitable one in your boxes.`,
            `Kies zelf een kaart bij ${card.name}: er is geen passende in jullie dozen.`,
          ),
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
  const count = players === 2 ? 8 : 12;
  return [
    t(
      `${count} cards of ${joinNames(victory)}. 10 of the other piles.`,
      `${count} kaarten van ${joinNames(victory)}. Van de andere stapels 10.`,
    ),
  ];
}

function landscapeSteps(players) {
  const landscapes = findCards(state.game.landscapes);
  const prophecies = landscapes.filter((card) => hasType(card, 'Prophecy'));
  const others = landscapes.filter((card) => !hasType(card, 'Prophecy') && !hasType(card, 'Ally'));
  const steps = prophecies.map((card) =>
    t(
      `${SUNS[players]} Sun tokens on the Prophecy ${card.name}.`,
      `${SUNS[players]} zonfiches op de Profetie ${card.name}.`,
    ),
  );
  if (others.length)
    steps.push(t(`Next to the Supply: ${joinNames(others)}.`, `Naast de voorraad: ${joinNames(others)}.`));
  if (others.some((card) => hasType(card, 'Project'))) {
    steps.push(t('2 cubes for everyone, for the Projects.', 'Voor iedereen 2 blokjes, voor de projecten.'));
  }
  return steps;
}

function startingDeck(cards) {
  const heirlooms = findCards(cards.filter((card) => card.heirloom).map((card) => card.heirloom));
  const treasures = [`${7 - heirlooms.length} ${t('Coppers', 'Koper')}`, ...names(heirlooms)].join(', ');
  return usesShelters()
    ? t(
        `Everyone starts with ${treasures}, Hovel, Necropolis and Overgrown Estate.`,
        `Iedereen begint met ${treasures}, Hutje, Necropolis en Verwilderd Landgoed.`,
      )
    : t(
        `Everyone starts with ${treasures} and 3 Estates.`,
        `Iedereen begint met ${treasures} en 3 Landgoederen.`,
      );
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
    ...piles.map(
      ({ part, askedBy }) => `${PILES[part].describe(players)} (${t('for', 'voor')} ${askedBy.join(', ')}).`,
    ),
    ...(piles.some(({ part }) => part === 'curses')
      ? []
      : [
          t(
            'Curses can stay in the box: no card hands them out.',
            'Vloeken kunnen in de doos blijven: geen kaart deelt ze uit.',
          ),
        ]),
    ...choiceSteps(cards),
    ...victoryPileStep(players),
    ...cards.filter((card) => CARD_SETUP[card.id]).map((card) => CARD_SETUP[card.id](players)),
    ...cards
      .filter((card) => card.artifacts)
      .map((card) =>
        t(
          `${joinNames(findCards(card.artifacts))}, next to the Supply (for ${card.name}).`,
          `${joinNames(findCards(card.artifacts))}, naast de voorraad (voor ${card.name}).`,
        ),
      ),
    ...landscapeSteps(players),
    ...tokens.map(({ part }) => TOKENS[part].ready),
    ...(players > 4
      ? [
          t(
            'With 5 or 6 players you need extra Copper and Provinces, for example from a second box.',
            'Met 5 of 6 spelers heb je extra Koper en Provincies nodig, bijvoorbeeld uit een tweede doos.',
          ),
        ]
      : []),
    startingDeck(cards),
  ];
}
