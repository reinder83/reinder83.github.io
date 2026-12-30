// The page where you choose which sets you own. On the first visit it asks for them.
import { wikiPage } from '../cards.js';
import { SET_INFO } from '../data/set-info.js';
import { create, createButton, element, externalLink, setLabel, setName } from '../html.js';
import { ALL_SETS } from '../my-sets.js';
import { chooseEditions, mySets, ownedSets, state } from '../state.js';

const EDITIONS = [
  ['1e editie', 1],
  ['2e editie', 2],
  ['Allebei', 3],
];
const WITHOUT_EDITIONS = [['Heb ik', 3]];

const INTRO = {
  first:
    'Welkom! Kies de Dominion-dozen die je hebt, dan krijg je alleen spellen die je echt kunt spelen. Je kunt dit overslaan: dan doen alle dozen mee.',
  later:
    'Kies welke Dominion-dozen je hebt. Dit wordt bewaard op dit apparaat, en 3D-print gebruikt dezelfde keuze.',
};

export const isFirstVisit = () => !mySets && !state.hasBeenAsked;

function describeCount() {
  if (!mySets) return 'Je hebt nog niets gekozen, dus alle dozen doen mee.';
  const count = ownedSets().length;
  return count === 1 ? 'Je hebt 1 doos.' : `Je hebt ${count} dozen.`;
}

function renderSet({ id, hasEditions }, onChange) {
  const owned = mySets?.[id] || 0;
  const choose = (editions) => () => {
    chooseEditions(id, editions);
    onChange();
  };
  const buttons = create(
    'div',
    { className: 'row small', role: 'group', ariaLabel: setName(id) },
    createButton('Niet', choose(0), !owned),
    ...(hasEditions ? EDITIONS : WITHOUT_EDITIONS).map(([text, editions]) =>
      createButton(text, choose(editions), hasEditions ? owned === editions : owned > 0),
    ),
  );
  const { about, wiki } = SET_INFO[id];
  const item = create('li', { className: owned ? 'is-owned' : '' });
  item.innerHTML = `${setLabel(id)}<p>${about}</p>${externalLink(wikiPage(wiki), 'Meer op de wiki (Engels)')}`;
  item.append(buttons);
  return item;
}

export function renderMySets(onChange) {
  const isFirst = !element('start-bar').hidden;
  element('my-sets-title').textContent = isFirst ? 'Welke dozen heb je?' : 'Mijn dozen';
  element('my-sets-intro').textContent = isFirst ? INTRO.first : INTRO.later;
  element('set-count').textContent = describeCount();
  element('start').textContent = mySets ? 'Klaar' : 'Overslaan';
  // Keeps the keyboard focus on the same button after redrawing the list.
  const buttons = () => [...element('set-list').querySelectorAll('button')];
  const focused = buttons().indexOf(document.activeElement);
  element('set-list').replaceChildren(...ALL_SETS.map((set) => renderSet(set, onChange)));
  if (focused >= 0) buttons()[focused].focus();
}
