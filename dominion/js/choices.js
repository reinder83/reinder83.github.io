// Some cards ask for a choice while setting up: an extra pile, or one of the ten piles that they belong to.
import { t } from './language.js';
import { LANDSCAPES, hasType } from './cards.js';

const costs = (card, ...prices) => !card.debt && !card.potion && prices.includes(card.cost);
const isAction = (card) => hasType(card, 'Action');

// fits: which cards you can choose. fromGame: one of the ten piles instead of a new card.
// place: 'supply' for an extra pile, 'aside' for a card that is set aside.
export const CHOICES = {
  'Young Witch': {
    fits: (card) => costs(card, 2, 3),
    place: 'supply',
    describe: (name) =>
      t(
        `${name} as an eleventh pile: the Bane pile (for Young Witch).`,
        `${name} als elfde stapel: de Banstapel (voor Jonge Heks).`,
      ),
  },
  Ferryman: {
    fits: (card) => costs(card, 3, 4),
    place: 'supply',
    describe: (name) =>
      t(`${name} next to the Supply (for Ferryman).`, `${name} naast de voorraad (voor Ferryman).`),
  },
  Riverboat: {
    fits: (card) => costs(card, 5) && isAction(card) && !hasType(card, 'Duration'),
    place: 'aside',
    describe: (name) => t(`Set aside 1 ${name} (for Riverboat).`, `1 kaart ${name} opzij (voor Riverboat).`),
  },
  'Way of the Mouse': {
    fits: (card) => costs(card, 2, 3) && isAction(card),
    place: 'aside',
    describe: (name) =>
      t(`Set aside 1 ${name} (for Way of the Mouse).`, `1 kaart ${name} opzij (voor Spoor van de Muis).`),
  },
  'Approaching Army': {
    fits: (card) => hasType(card, 'Attack'),
    place: 'supply',
    describe: (name) =>
      t(
        `${name} as an extra pile in the Supply (for Approaching Army).`,
        `${name} als extra stapel in de voorraad (voor Approaching Army).`,
      ),
  },
  Obelisk: {
    fits: isAction,
    fromGame: true,
    describe: (name) =>
      t(`In this game, Obelisk belongs to ${name}.`, `De Obelisk hoort in dit spel bij ${name}.`),
  },
};

for (const trait of LANDSCAPES.filter((card) => hasType(card, 'Trait'))) {
  CHOICES[trait.id] = {
    fits: (card) => (isAction(card) || hasType(card, 'Treasure')) && !hasType(card, 'Victory'),
    fromGame: true,
    describe: (name) =>
      t(`In this game, ${trait.name} belongs to ${name}.`, `${trait.name} hoort in dit spel bij ${name}.`),
  };
}
