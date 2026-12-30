// Which Dominion sets someone owns. Shared by the card chooser and the box maker: both pages are on the
// same address, so they can read the same browser storage. 3d-print/tools/build-web.js copies this file.
// Stored as { "base-game": 2, ... }: 1 = first edition, 2 = second edition, 3 = both, or a set without editions.
const MY_SETS_KEY = 'dominion-sets';
export const ALL_SETS = [
  // id, Dutch name, English name, has two editions
  ['base-game', 'Basisspel', 'Base game', true],
  ['intrigue', 'Intrige', 'Intrigue', true],
  ['seaside', 'Hijs de Zeilen', 'Seaside', true],
  ['alchemy', 'De Alchemisten', 'Alchemy', false],
  ['prosperity', 'Welvaart', 'Prosperity', true],
  ['cornucopia', 'Overvloed', 'Cornucopia', true],
  ['guilds', 'De Gilden', 'Guilds', true],
  ['hinterlands', 'Het Achterland', 'Hinterlands', true],
  ['dark-ages', 'Donkere Middeleeuwen', 'Dark Ages', false],
  ['adventures', 'Avonturen', 'Adventures', false],
  ['empires', 'Keizerrijken', 'Empires', false],
  ['nocturne', 'Nocturne', 'Nocturne', false],
  ['renaissance', 'Renaissance', 'Renaissance', false],
  ['menagerie', 'Menagerie', 'Menagerie', false],
  ['allies', 'Bondgenoten', 'Allies', false],
  ['plunder', 'Plunderen', 'Plunder', false],
  ['rising-sun', 'Rising Sun', 'Rising Sun', false],
  ['promo', 'Promokaarten', 'Promo cards', false],
].map(([id, nl, en, hasEditions]) => ({ id, nl, en, hasEditions }));

// Nothing chosen yet, or something unreadable, gives null. Both pages then use all sets.
export function readMySets() {
  try {
    const stored = JSON.parse(localStorage.getItem(MY_SETS_KEY));
    if (!stored || typeof stored !== 'object') return null;
    const chosen = ALL_SETS.filter(({ id }) => [1, 2, 3].includes(stored[id]));
    return chosen.length ? Object.fromEntries(chosen.map(({ id }) => [id, stored[id]])) : null;
  } catch {
    return null;
  }
}

export function writeMySets(mySets) {
  try {
    localStorage.setItem(MY_SETS_KEY, JSON.stringify(mySets));
  } catch {
    // Storage can be blocked, for example in a private window. Then the choice is only not remembered.
  }
}

// Calls back when the sets were changed on the other page, also when coming back to a page that was still open.
export function onMySetsChange(callback) {
  addEventListener('storage', (event) => {
    if (event.key === MY_SETS_KEY) callback();
  });
  addEventListener('pageshow', (event) => {
    if (event.persisted) callback();
  });
}
