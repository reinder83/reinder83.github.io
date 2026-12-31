// The page with everything for the chosen game: what to put ready, the cards and the rules.
import { t } from '../language.js';
import { byCost, findCards, hasType, isKingdomCard } from '../cards.js';
import { BASIC_RULES, GROUP_RULES, OVERPAY_RULE, SPLIT_PILE_RULE, TOKENS, TYPES } from '../data/texts.js';
import {
  badges,
  cardAnchor,
  create,
  createButton,
  definitions,
  detailList,
  element,
  emblem,
  frameStyle,
  priceIcons,
  setLabel,
  typeLabels,
  wikiLink,
} from '../html.js';
import { ALL_SETS } from '../my-sets.js';
import { cardsInGame, describeGame } from '../picker.js';
import {
  canUseColonies,
  canUseShelters,
  extraCards,
  neededParts,
  setupSteps,
  usesColonies,
  usesShelters,
} from '../setup.js';
import { gameLink, qrSquares } from '../share.js';
import { changeGame, state } from '../state.js';
import { renderPlayers } from './choose.js';

const renderCard = (card) => `
  <article class="framed card" style="${frameStyle(card)}" id="${cardAnchor(card)}">
    <div class="top">
      ${priceIcons(card)}
      <div><h3>${card.name}</h3>${setLabel(card.set)}${typeLabels(card)}</div>
      ${emblem(card)}
    </div>
    ${badges(card)}<p>${card.text}</p>${detailList(card)}${wikiLink(card)}
  </article>`;

function renderSetup(cards) {
  element('used-sets').innerHTML = ALL_SETS.map(({ id }) => [
    id,
    cards.filter((card) => card.set === id).length,
  ])
    .filter(([, count]) => count)
    .map(([id, count]) => setLabel(id, `: ${count}`))
    .join('');
  element('setup').innerHTML = setupSteps()
    .map((step) => `<li>${step}</li>`)
    .join('');

  const options = [];
  const addOption = (explanation, name, isOn, change) =>
    options.push(
      create('p', { textContent: explanation }),
      createButton(name, () => changeGame(change), isOn),
    );
  if (canUseShelters()) {
    const isOn = usesShelters();
    addOption(
      t(
        'You may use Shelters with Dark Ages, but you never have to.',
        'Onderdak mag bij Donkere Middeleeuwen, maar is nooit nodig.',
      ),
      t('Play with Shelters', 'Met Onderdak spelen'),
      isOn,
      {
        shelters: !isOn,
      },
    );
  }
  if (canUseColonies()) {
    const isOn = usesColonies();
    addOption(
      t(
        'You may use Colonies and Platinum with Prosperity, but you never have to. They make the game longer.',
        'Kolonies en Platina mogen bij Welvaart, maar zijn nooit nodig. Het spel duurt er langer door.',
      ),
      t('Play with Colonies', 'Met Kolonies spelen'),
      isOn,
      { colonies: !isOn },
    );
  }
  element('setup-options').hidden = !options.length;
  element('setup-options').replaceChildren(...options);
}

function renderJumpButtons(cards, hasExtra) {
  const jumpTo = (text, id) => createButton(text, () => element(id).scrollIntoView());
  element('jump').replaceChildren(
    ...cards.map((card) => jumpTo(card.name, cardAnchor(card))),
    ...(hasExtra ? [jumpTo(t('Extra cards', 'Extra kaarten'), 'extra-section')] : []),
    jumpTo(t('Rules', 'Regels'), 'rules'),
    jumpTo(t('Basic rules', 'Basisregels'), 'basic-rules'),
  );
}

// Only the rules that this game needs.
function rulesFor(cards, shown) {
  const groups = {
    duration: (card) => hasType(card, 'Duration'),
    reaction: (card) => hasType(card, 'Reaction'),
    doubleType: (card) => hasType(card, 'Victory') && card.types.length > 1,
    onTrash: (card) => card.onTrash,
  };
  const groupRules = Object.entries(groups).flatMap(([group, belongs]) => {
    const names = shown.filter((card) => isKingdomCard(card) && belongs(card)).map((card) => card.name);
    const [title, text] = GROUP_RULES[group];
    return names.length ? [[title, `${text}${names.join(', ')}.`]] : [];
  });
  const tokenRules = neededParts()
    .filter(({ part }) => TOKENS[part])
    .map(({ part }) => TOKENS[part].rule);
  const typeRules = Object.entries(TYPES)
    .filter(([type, [, text]]) => text && shown.some((card) => hasType(card, type)))
    .map(([, [name, text]]) => [`${t('Type', 'Soort')}: ${name}`, text]);
  return [
    ...groupRules,
    ...tokenRules,
    ...(cardsInGame().some((card) => card.splitPile) ? [SPLIT_PILE_RULE] : []),
    ...(cards.some((card) => card.overpay) ? [OVERPAY_RULE] : []),
    ...typeRules,
  ];
}

// ---------- Sharing ----------

const showShareResult = (...content) => element('share-result').replaceChildren(...content);

async function copyLink(url) {
  try {
    await navigator.clipboard.writeText(url);
    showShareResult(
      t(
        'Link copied. Paste it in a message to the others.',
        'Link gekopieerd. Plak hem in een bericht aan de anderen.',
      ),
    );
  } catch {
    // Copying can be blocked. Then the link itself can be held or copied by hand.
    showShareResult(
      t('Copy this link: ', 'Kopieer deze link: '),
      create('a', { href: url, textContent: url }),
    );
  }
}

// A phone has its own share menu, with WhatsApp and so on. On a computer copying is handier.
const linkToGame = () => gameLink(state, location.origin + location.pathname);

async function shareGame() {
  const url = linkToGame();
  const text = `Dominion: ${describeGame().title}`;
  showShareResult();
  if (!navigator.share || !matchMedia('(pointer: coarse)').matches) return copyLink(url);
  try {
    await navigator.share({ title: text, text, url });
  } catch (error) {
    if (error.name !== 'AbortError') await copyLink(url); // AbortError: the menu was closed
  }
}

function renderQrCode() {
  const { hidden } = element('qr');
  element('show-qr').textContent = hidden
    ? t('Show QR code', 'Toon QR-code')
    : t('Hide QR code', 'Verberg QR-code');
  element('show-qr').setAttribute('aria-expanded', !hidden);
  if (hidden) return;
  const MARGIN = 4; // cameras need this much white around the code
  const squares = qrSquares(linkToGame());
  const size = squares.length + 2 * MARGIN;
  const path = squares
    .flatMap((row, y) => row.map((isDark, x) => (isDark ? `M${x + MARGIN} ${y + MARGIN}h1v1h-1z` : '')))
    .join('');
  element('qr-code').innerHTML = `
    <svg viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" role="img"
      aria-label="${t('QR code of this game', 'QR-code van dit spel')}"><path d="${path}"/></svg>`;
}

export function startSharing() {
  element('share').onclick = shareGame;
  element('show-qr').onclick = () => {
    element('qr').hidden = !element('qr').hidden;
    renderQrCode();
  };
}

// ---------- Page ----------

export function renderGame() {
  const cards = findCards(state.game.cards).sort(byCost);
  if (!cards.length) return;
  const landscapes = findCards(state.game.landscapes);
  const extra = extraCards();
  const { title, why } = describeGame();
  element('game-title').textContent = title;
  element('game-why').textContent = why;
  showShareResult(); // a copied link no longer fits after a change
  renderQrCode();
  renderPlayers('game-players');
  renderSetup(cards);
  renderJumpButtons([...cards, ...landscapes], extra.length > 0);

  const sections = [
    ['game-kingdom', cards],
    ['game-landscapes', landscapes],
    ['game-extra', extra],
  ];
  for (const [id, sectionCards] of sections) {
    element(id).innerHTML = sectionCards.map(renderCard).join('');
    element(id).parentElement.hidden = !sectionCards.length;
  }
  element('rule-list').innerHTML = definitions(rulesFor(cards, [...cards, ...landscapes, ...extra]));
  element('basic-rule-list').innerHTML = definitions(BASIC_RULES);
}
