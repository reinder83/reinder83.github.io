// The page where you choose which sets you own. On the first visit it asks for them.
import { t } from '../language.js';
import { wikiPage } from '../cards.js';
import { SET_INFO } from '../data/set-info.js';
import { create, createButton, element, externalLink, setLabel, setName } from '../html.js';
import { ALL_SETS } from '../my-sets.js';
import { chooseEditions, mySets, ownedSets, state } from '../state.js';

const EDITIONS = [
  [t('1st edition', '1e editie'), 1],
  [t('2nd edition', '2e editie'), 2],
  [t('Both', 'Allebei'), 3],
];
const WITHOUT_EDITIONS = [[t('I have it', 'Heb ik'), 3]];

const INTRO = {
  first: t(
    'Welcome! Choose the Dominion boxes you own, so that you only get games you can really play. You can skip this: then all boxes take part.',
    'Welkom! Kies de Dominion-dozen die je hebt, dan krijg je alleen spellen die je echt kunt spelen. Je kunt dit overslaan: dan doen alle dozen mee.',
  ),
  later: t(
    'Choose which Dominion boxes you own. This is saved on this device, and 3D print uses the same choice.',
    'Kies welke Dominion-dozen je hebt. Dit wordt bewaard op dit apparaat, en 3D-print gebruikt dezelfde keuze.',
  ),
};

export const isFirstVisit = () => !mySets && !state.hasBeenAsked;

function describeCount() {
  if (!mySets)
    return t(
      'You have not chosen anything yet, so all boxes take part.',
      'Je hebt nog niets gekozen, dus alle dozen doen mee.',
    );
  const count = ownedSets().length;
  return count === 1
    ? t('You have 1 box.', 'Je hebt 1 doos.')
    : t(`You have ${count} boxes.`, `Je hebt ${count} dozen.`);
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
    createButton(t('No', 'Niet'), choose(0), !owned),
    ...(hasEditions ? EDITIONS : WITHOUT_EDITIONS).map(([text, editions]) =>
      createButton(text, choose(editions), hasEditions ? owned === editions : owned > 0),
    ),
  );
  const { about, wiki } = SET_INFO[id];
  const item = create('li', { className: owned ? 'is-owned' : '' });
  item.innerHTML = `${setLabel(id)}<p>${about}</p>${externalLink(wikiPage(wiki), t('More on the wiki', 'Meer op de wiki (Engels)'))}`;
  item.append(buttons);
  return item;
}

export function renderMySets(onChange) {
  const isFirst = !element('start-bar').hidden;
  element('my-sets-title').textContent = isFirst
    ? t('Which boxes do you have?', 'Welke dozen heb je?')
    : t('My sets', 'Mijn dozen');
  element('my-sets-intro').textContent = isFirst ? INTRO.first : INTRO.later;
  element('set-count').textContent = describeCount();
  element('start').textContent = mySets ? t('Done', 'Klaar') : t('Skip', 'Overslaan');
  // Keeps the keyboard focus on the same button after redrawing the list.
  const buttons = () => [...element('set-list').querySelectorAll('button')];
  const focused = buttons().indexOf(document.activeElement);
  element('set-list').replaceChildren(...ALL_SETS.map((set) => renderSet(set, onChange)));
  if (focused >= 0) buttons()[focused].focus();
}
