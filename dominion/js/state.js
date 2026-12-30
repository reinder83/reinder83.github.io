// What the app remembers on this device, except for the sets someone owns (see my-sets.js).
import { ALL_CARDS, findCard } from './cards.js';
import { COMBOS } from './data/combos.js';
import { ALL_SETS, onMySetsChange, readMySets, writeMySets } from './my-sets.js';

const STORAGE_KEY = 'dominion-card-chooser';
const OLD_STORAGE_KEY = 'dominion1'; // until December 2026, with Dutch card names

// The game on screen. Saved games have the same fields, plus a title.
const EMPTY_GAME = {
  cards: [], // ids of the 10 kingdom cards
  landscapes: [],
  picks: {}, // { card: extra pile that was chosen for it }, see choices.js
  suggestion: null, // id of the combo or recommended set it came from
  shelters: false,
  colonies: false,
};
export const state = {
  style: 'combo',
  skippedSets: [], // sets you own that do not take part now
  withAttacks: true,
  withLandscapes: true,
  players: 2,
  locked: [], // cards that stay when asking for a new game
  showTexts: true,
  savedGames: [],
  hasBeenAsked: false, // whether the question about your sets was answered or skipped
  game: { ...EMPTY_GAME },
};

export let mySets = null; // { set: edition }, or null as long as nothing was chosen

const listeners = [];
export const onStateChange = (listener) => listeners.push(listener);
export function changeState(changes = {}) {
  Object.assign(state, changes);
  listeners.forEach((listener) => listener());
  saveState();
}
export const startGame = (game) => changeState({ game: { ...EMPTY_GAME, ...game } });
export const changeGame = (changes) => startGame({ ...state.game, ...changes });

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be blocked, for example in a private window. Then nothing is remembered.
  }
}

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

export function loadState() {
  mySets = readMySets();
  const saved = readStorage(STORAGE_KEY) || readOldState();
  if (saved) Object.assign(state, saved);
  // A card can disappear in a later version; a game with such a card is no longer complete.
  if (![...state.game.cards, ...state.game.landscapes].every(findCard)) state.game = { ...EMPTY_GAME };
}

// ---------- Sets ----------

// Without a choice all sets take part.
export const ownedEditions = (set) => (mySets ? mySets[set] || 0 : 3);
export const ownedSets = () => ALL_SETS.filter(({ id }) => ownedEditions(id));
export const isOwned = (card) => Boolean(ownedEditions(card.set) & (card.edition || 3));

export function chooseEditions(set, editions) {
  const { [set]: _, ...others } = mySets || {};
  writeMySets(editions ? { ...others, [set]: editions } : others);
  mySets = readMySets();
  state.skippedSets = state.skippedSets.filter((id) => id !== set);
}

export function onSetsChangedElsewhere(callback) {
  onMySetsChange(() => {
    mySets = readMySets();
    callback();
  });
}

// ---------- The first version of the app ----------

const OLD_SETS = {
  basis: 'base-game',
  intrige: 'intrigue',
  zeilen: 'seaside',
  alchemisten: 'alchemy',
  welvaart: 'prosperity',
  overvloed: 'cornucopia',
  gilden: 'guilds',
  achterland: 'hinterlands',
  donker: 'dark-ages',
  avonturen: 'adventures',
  keizerrijken: 'empires',
  bondgenoten: 'allies',
  plunderen: 'plunder',
  risingsun: 'rising-sun',
};

function readOldState() {
  const old = readStorage(OLD_STORAGE_KEY);
  if (!old) return null;
  const idByName = new Map(ALL_CARDS.map((card) => [card.name, card.id]));
  const toIds = (names = []) => names.map((name) => idByName.get(name)).filter(Boolean);
  const toSuggestion = (combo) =>
    COMBOS.find(({ name }) => name === combo)?.id ||
    (/^o\d+$/.test(combo) ? `recommended-${Number(combo.slice(1)) + 1}` : null);
  const toGame = (game) => ({
    ...EMPTY_GAME,
    cards: toIds(game.game),
    landscapes: toIds(game.lands),
    picks: Object.fromEntries(Object.entries(game.picks || {}).map(toIds)),
    suggestion: toSuggestion(game.combo),
    shelters: Boolean(game.shelters),
    colonies: Boolean(game.colony),
  });

  if (!mySets && old.sets?.length) {
    const editions = old.sets.map((set) => [
      OLD_SETS[set],
      set === 'donker' ? 3 : Number(old.ed?.[set]) || 2,
    ]);
    writeMySets(Object.fromEntries(editions));
    mySets = readMySets();
  }
  const current = toGame(old);
  return {
    style: old.mode || state.style,
    skippedSets: (old.off || []).map((set) => OLD_SETS[set] || set),
    withAttacks: old.attacks !== false,
    withLandscapes: old.useLands !== false,
    players: old.players || state.players,
    locked: toIds(old.lock),
    showTexts: old.explain !== false,
    savedGames: (old.fav || [])
      .map((game) => ({ title: game.title, ...toGame(game) }))
      .filter((game) => game.cards.length === 10),
    hasBeenAsked: Boolean(old.asked),
    game: current.cards.length === 10 ? current : { ...EMPTY_GAME },
  };
}
