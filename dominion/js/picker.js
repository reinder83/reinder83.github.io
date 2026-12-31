// Chooses the cards for a game.
import { t } from './language.js';
import { KINGDOM_CARDS, LANDSCAPES, findCard, findCards, hasRole, hasType, totalCost } from './cards.js';
import { CHOICES } from './choices.js';
import { COMBOS } from './data/combos.js';
import { RECOMMENDED } from './data/recommended.js';
import { changeGame, changeState, isOwned, startGame, state } from './state.js';

export const GAME_SIZE = 10;
const TRIES = 80; // how many random games to compare for a balanced one
const SWAP_TRIES = 6;

// Kinds of games. needs: how many cards with a role there are at least.
export const STYLES = {
  combo: { name: t('Combo', 'Combinatie') },
  official: { name: t('From the rulebook', 'Uit de spelregels') },
  money: {
    name: t('Lots of money', 'Veel geld'),
    why: t(
      'Many cards that give money. You can quickly buy Gold and Provinces.',
      'Veel kaarten die geld opleveren. Je koopt snel Goud en Provincies.',
    ),
    needs: { money: 6 },
  },
  action: {
    name: t('Lots of Actions', 'Veel acties'),
    why: t(
      'Villages give extra Actions, other cards fill your hand. Good for long turns with many cards in a row.',
      'Dorpen geven extra acties, andere kaarten vullen je hand. Goed voor lange beurten met veel kaarten achter elkaar.',
    ),
    needs: { village: 3, draw: 4 },
  },
  attack: {
    name: t('Lots of Attacks', 'Veel aanvallen'),
    why: t(
      "You really get in each other's way. There is also a card to defend yourself.",
      'Je zit elkaar flink dwars. Er zit ook een kaart bij waarmee je je kunt verdedigen.',
    ),
    needs: { attack: 4, defence: 1 },
  },
  small: {
    name: t('Small deck', 'Klein deck'),
    why: t(
      'Trash your weak cards, so that you keep drawing your best ones.',
      'Gooi je zwakke kaarten weg, zodat je steeds je beste kaarten trekt.',
    ),
    needs: { trash: 4 },
  },
  balance: {
    name: t('Balanced', 'Gebalanceerd'),
    title: t('Balanced game', 'Gebalanceerd spel'),
    why: t(
      'A mix of cheap and expensive, with extra Actions, card drawing, trashing and an extra Buy wherever possible.',
      'Een mix van goedkoop en duur, met zo veel mogelijk extra acties, trekken, opruimen en een extra koop.',
    ),
  },
  random: {
    name: t('Random', 'Willekeurig'),
    title: t('Random game', 'Willekeurig spel'),
    why: t('Ten cards, purely by luck.', 'Tien kaarten, puur op geluk.'),
  },
};

export function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

const takesPart = (card) => isOwned(card) && !state.skippedSets.includes(card.set);
export const availableCards = () =>
  KINGDOM_CARDS.filter((card) => takesPart(card) && (state.withAttacks || !hasRole(card, 'attack')));

// How nice a game is to play: a bit of everything, cheap and expensive, and not too many attacks.
function rateGame(cards) {
  const count = (test) => cards.filter(test).length;
  const roles = ['village', 'draw', 'trash', 'buy'].filter((role) =>
    cards.some((card) => hasRole(card, role)),
  );
  const cheap = count((card) => totalCost(card) <= 3);
  const expensive = count((card) => totalCost(card) >= 5);
  const tooMany = (amount, limit) => Math.max(0, amount - limit);
  return (
    roles.length * 3 +
    (cheap >= 2 ? 2 : 0) +
    (expensive >= 2 ? 2 : 0) -
    tooMany(expensive, 5) -
    tooMany(
      count((card) => hasRole(card, 'attack')),
      2,
    ) *
      2 -
    tooMany(
      count((card) => hasRole(card, 'points')),
      2,
    ) -
    // The potion pile is only worth it for more than one card.
    (count((card) => card.potion) === 1 ? 4 : 0)
  );
}

function completeCards(start, available) {
  const others = available.filter((card) => !start.includes(card));
  const tries = state.style === 'random' ? 1 : TRIES;
  let best;
  for (let i = 0; i < tries; i++) {
    const cards = [...start, ...shuffle(others).slice(0, Math.max(0, GAME_SIZE - start.length))];
    const rating = rateGame(cards);
    if (!best || rating > best.rating) best = { cards, rating };
  }
  return best.cards;
}

// One of the suggestions, but not the same as last time if there is another one.
function pickSuggestion(suggestions) {
  const others = suggestions.filter(({ id }) => id !== state.game.suggestion);
  return shuffle(others.length ? others : suggestions)[0];
}

function pickRecommended(available) {
  const fits = RECOMMENDED.filter(
    ({ cards, landscapes = [] }) =>
      findCards(cards).every((card) => available.includes(card)) && findCards(landscapes).every(takesPart),
  );
  const withLocked = fits.filter(({ cards }) => state.locked.every((id) => cards.includes(id)));
  if (!withLocked.length && fits.length) state.locked = [];
  return pickSuggestion(withLocked.length ? withLocked : fits);
}

function pickCombo(available) {
  return pickSuggestion(
    COMBOS.filter(
      ({ cards }) =>
        findCards(cards).every((card) => available.includes(card)) &&
        new Set([...cards, ...state.locked]).size <= GAME_SIZE,
    ),
  );
}

function pickForStyle(needs, locked, available) {
  let cards = [...locked];
  for (const [role, wanted] of Object.entries(needs)) {
    const present = cards.filter((card) => hasRole(card, role)).length;
    const options = available.filter((card) => hasRole(card, role) && !cards.includes(card));
    cards = [...cards, ...shuffle(options).slice(0, Math.max(0, wanted - present))];
  }
  return cards.slice(0, Math.max(GAME_SIZE, locked.length));
}

export function suggestGame() {
  const available = availableCards();
  if (available.length < GAME_SIZE) return startGame({});
  const locked = findCards(state.locked).filter((card) => available.includes(card));
  state.locked = locked.map(({ id }) => id);

  let start = locked;
  let combo;
  if (state.style === 'official') {
    const recommended = pickRecommended(available);
    if (recommended) {
      const { id, cards, landscapes = [], picks = {}, shelters = false, colonies = false } = recommended;
      return startGame({ cards, landscapes, picks, shelters, colonies, suggestion: id });
    }
  } else if (state.style === 'combo') {
    combo = pickCombo(available);
    if (combo) start = [...new Set([...locked, ...findCards(combo.cards)])];
  } else if (STYLES[state.style].needs) {
    start = pickForStyle(STYLES[state.style].needs, locked, available);
  }
  startGame({
    cards: completeCards(start, available).map(({ id }) => id),
    landscapes: pickLandscapes(),
    suggestion: combo?.id || null,
  });
}

export function swapCard(id) {
  const options = availableCards().filter((card) => !state.game.cards.includes(card.id));
  if (!options.length) return;
  const others = findCards(state.game.cards.filter((other) => other !== id));
  const best = shuffle(options)
    .slice(0, state.style === 'random' ? 1 : SWAP_TRIES)
    .map((card) => ({ card, rating: rateGame([...others, card]) }))
    .sort((a, b) => b.rating - a.rating)[0].card;
  replaceCard(id, best.id);
}

function replaceCard(oldId, newId) {
  state.locked = state.locked.filter((id) => id !== oldId);
  changeGame({ cards: state.game.cards.map((id) => (id === oldId ? newId : id)) });
}

export const canAddToGame = (card) =>
  availableCards().includes(card) &&
  !state.game.cards.includes(card.id) &&
  state.game.cards.some((id) => !state.locked.includes(id));

// Puts a card in the game instead of one that is not locked. Returns the card that had to go.
export function addToGame(card) {
  const removed = shuffle(state.game.cards.filter((id) => !state.locked.includes(id)))[0];
  replaceCard(removed, card.id);
  changeState({ locked: [...state.locked, card.id] });
  return findCard(removed);
}

// ---------- Landscapes ----------

// Allies and Prophecies only take part when a card asks for them. The others are a free choice.
const REQUIRED_LANDSCAPES = { Ally: 'Liaison', Prophecy: 'Omen' };
const isOptional = (card) => !(card.types[0] in REQUIRED_LANDSCAPES);
const optionalLandscapes = () => LANDSCAPES.filter((card) => takesPart(card) && isOptional(card));
export const hasLandscapes = () => optionalLandscapes().length > 0;

function pickLandscapes() {
  if (!state.withLandscapes) return [];
  const amount = Math.random() < 0.5 ? 1 : 2;
  return shuffle(optionalLandscapes())
    .slice(0, amount)
    .map(({ id }) => id);
}

export function toggleLandscapes() {
  state.withLandscapes = !state.withLandscapes;
  changeGame({ landscapes: pickLandscapes() });
}

export function swapLandscape(id) {
  const old = findCard(id);
  const options = isOptional(old)
    ? optionalLandscapes()
    : LANDSCAPES.filter((card) => takesPart(card) && hasType(card, old.types[0]));
  const [next] = shuffle(options.filter((card) => !state.game.landscapes.includes(card.id)));
  if (!next) return;
  changeGame({ landscapes: state.game.landscapes.map((other) => (other === id ? next.id : other)) });
}

// ---------- What the chosen cards need ----------

export const cardsInGame = ({ cards, landscapes, picks } = state.game) =>
  findCards([...cards, ...landscapes, ...Object.values(picks)]);

function completeLandscapes(game) {
  for (const [type, neededBy] of Object.entries(REQUIRED_LANDSCAPES)) {
    const isNeeded = cardsInGame(game).some((card) => hasType(card, neededBy));
    const present = game.landscapes.filter((id) => hasType(findCard(id), type));
    if (!isNeeded) {
      game.landscapes = game.landscapes.filter((id) => !present.includes(id));
    } else if (!present.length) {
      const all = LANDSCAPES.filter((card) => hasType(card, type));
      const own = all.filter(takesPart);
      game.landscapes = [...game.landscapes, shuffle(own.length ? own : all)[0].id];
    }
  }
}

function completePicks(game) {
  const picks = {};
  for (const id of [...game.cards, ...game.landscapes]) {
    const choice = CHOICES[id];
    if (!choice) continue;
    const isPossible = (card) =>
      choice.fits(card) &&
      !Object.values(picks).includes(card.id) &&
      game.cards.includes(card.id) === Boolean(choice.fromGame);
    const current = findCard(game.picks[id]);
    const options = choice.fromGame ? findCards(game.cards) : availableCards();
    const pick = current && isPossible(current) ? current : shuffle(options.filter(isPossible))[0];
    if (pick) picks[id] = pick.id;
  }
  game.picks = picks;
}

// Adds the Ally, Prophecy and extra piles that the cards ask for, and removes those no longer needed.
export function completeGame() {
  const { game } = state;
  // Twice, because an extra pile can ask for something too.
  for (let round = 0; round < 2; round++) {
    completeLandscapes(game);
    completePicks(game);
  }
}

// ---------- Title and explanation ----------

// Translated recommended sets have the English name behind the Dutch one: "Eerste spel (First Game)".
const suggestionName = ({ name }) => t(name.match(/\(([^()]+)\)$/)?.[1] || name, name);

export function describeGame() {
  const { cards, suggestion } = state.game;
  const saved = state.savedGames.find((game) => game.cards.join() === cards.join());
  const found = [...COMBOS, ...RECOMMENDED].find(({ id }) => id === suggestion);
  const source = found?.cards.every((id) => cards.includes(id)) ? found : null;
  const chosen = STYLES[state.game.style || state.style];
  const style = chosen.why ? chosen : STYLES.balance;
  return {
    title: saved?.title || (source && suggestionName(source)) || style.title || style.name,
    why: source
      ? source.why ||
        t(
          'A recommended set of 10 cards from the rulebook.',
          'Een aanbevolen set van 10 kaarten uit de spelregels.',
        )
      : style.why,
    saved,
  };
}
