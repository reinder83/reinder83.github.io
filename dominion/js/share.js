// A link with a whole game in it, so that everyone at the table can open the same cards and rules.
// It looks like #game?cards=moat.village&next=way-of-the-mouse&players=3. Everything is behind the #,
// so it is never sent to the server.
import { cardSlug, findCardBySlug, isKingdomCard } from './cards.js';
import { CHOICES } from './choices.js';
import { GAME_SIZE, STYLES } from './picker.js';

const START = '#game?';
export const PLAYERS = [2, 3, 4, 5, 6];

export const isGameLink = (hash) => hash.startsWith(START);

const toList = (ids) => ids.map((id) => cardSlug({ id })).join('.');

export function gameLink({ game, players, style }, page) {
  const fields = {
    cards: toList(game.cards),
    next: toList(game.landscapes),
    picks: toList(Object.entries(game.picks).flat()), // card.pile.card.pile
    players,
    style: game.style || style,
    suggestion: game.suggestion,
    shelters: game.shelters && 1,
    colonies: game.colonies && 1,
  };
  const filled = Object.entries(fields).filter(([, value]) => value);
  return `${page}${START}${new URLSearchParams(filled)}`;
}

// Gives { game, players }, or null if the link is damaged or has a card that this app does not know.
export function readGameLink(hash) {
  const fields = new URLSearchParams(hash.slice(START.length));
  const readCards = (name) => (fields.get(name) || '').split('.').filter(Boolean).map(findCardBySlug);
  const cards = readCards('cards');
  const landscapes = readCards('next');
  const picks = readCards('picks');
  if (![...cards, ...landscapes, ...picks].every(Boolean)) return null;
  if (cards.length !== GAME_SIZE || new Set(cards).size !== GAME_SIZE || !cards.every(isKingdomCard))
    return null;
  if (!landscapes.every((card) => card.kind === 'landscapes')) return null;

  const pairs = [];
  for (let i = 0; i + 1 < picks.length; i += 2) {
    if (CHOICES[picks[i].id] && isKingdomCard(picks[i + 1])) pairs.push([picks[i].id, picks[i + 1].id]);
  }
  const players = Number(fields.get('players'));
  const style = fields.get('style');
  return {
    players: PLAYERS.includes(players) ? players : 2,
    game: {
      cards: cards.map(({ id }) => id),
      landscapes: [...new Set(landscapes)].map(({ id }) => id),
      picks: Object.fromEntries(pairs),
      style: Object.hasOwn(STYLES, style || '') ? style : null,
      suggestion: fields.get('suggestion'),
      shelters: fields.has('shelters'),
      colonies: fields.has('colonies'),
      isShared: true,
    },
  };
}
