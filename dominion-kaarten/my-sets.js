// Which Dominion sets someone owns. Shared by the card chooser (/dominion-kaarten/) and the box maker
// (/dominion-box-maker/): both pages are on the same address, so they can read the same browser storage.
// Stored as { "base-game": 2, ... }: 1 = first edition, 2 = second edition, 3 = both, or a set without editions.
const MY_SETS_KEY = 'dominion-sets';
const ALL_SETS = [
  // id, Dutch name, English name, key in the card chooser, has two editions
  ['base-game', 'Basisspel', 'Base game', 'basis', true],
  ['intrigue', 'Intrige', 'Intrigue', 'intrige', true],
  ['seaside', 'Hijs de Zeilen', 'Seaside', 'zeilen', true],
  ['alchemy', 'De Alchemisten', 'Alchemy', 'alchemisten', false],
  ['prosperity', 'Welvaart', 'Prosperity', 'welvaart', true],
  ['cornucopia', 'Overvloed', 'Cornucopia', 'overvloed', true],
  ['guilds', 'De Gilden', 'Guilds', 'gilden', true],
  ['hinterlands', 'Het Achterland', 'Hinterlands', 'achterland', true],
  ['dark-ages', 'Donkere Middeleeuwen', 'Dark Ages', 'donker', false],
  ['adventures', 'Avonturen', 'Adventures', 'avonturen', false],
  ['empires', 'Keizerrijken', 'Empires', 'keizerrijken', false],
  ['nocturne', 'Nocturne', 'Nocturne', 'nocturne', false],
  ['renaissance', 'Renaissance', 'Renaissance', 'renaissance', false],
  ['menagerie', 'Menagerie', 'Menagerie', 'menagerie', false],
  ['allies', 'Bondgenoten', 'Allies', 'bondgenoten', false],
  ['plunder', 'Plunderen', 'Plunder', 'plunderen', false],
  ['rising-sun', 'Rising Sun', 'Rising Sun', 'risingsun', false],
  ['promo', 'Promokaarten', 'Promo cards', 'promo', false],
].map(([id, nl, en, key, editions]) => ({ id, nl, en, key, editions }));

// Nothing stored yet, or something unreadable, gives null.
function readMySets() {
  try {
    const stored = JSON.parse(localStorage.getItem(MY_SETS_KEY));
    if (!stored || typeof stored !== 'object') return null;
    return Object.fromEntries(
      ALL_SETS.filter(({ id }) => [1, 2, 3].includes(stored[id])).map(({ id }) => [id, stored[id]]),
    );
  } catch {
    return null;
  }
}

function writeMySets(mySets) {
  try {
    localStorage.setItem(MY_SETS_KEY, JSON.stringify(mySets));
  } catch {
    // Storage can be blocked, for example in a private window. Then the choice is only not remembered.
  }
}

// Calls back when the sets were changed on the other page, also when coming back to a page that was still open.
function onMySetsChange(callback) {
  addEventListener('storage', (event) => {
    if (event.key === MY_SETS_KEY) callback();
  });
  addEventListener('pageshow', (event) => {
    if (event.persisted) callback();
  });
}
if (typeof module !== 'undefined') module.exports = { ALL_SETS };
