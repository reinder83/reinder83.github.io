// The language choice, shared by the card chooser and the box maker (3d-print/tools/build-web.js copies this file).
// A page is written in one language, with the other one in data-nl or data-en attributes.
const LANGUAGE_KEY = 'language';
export let language = findLanguage();

function findLanguage() {
  const fromAddress = new URLSearchParams(globalThis.location?.search).get('lang');
  const fromBrowser = (navigator.language || '').slice(0, 2);
  // The card chooser was only in Dutch at first: for someone who already used it, nothing changes.
  const usedDutchApp = readStorage('dominion-card-chooser') || readStorage('dominion1');
  const found = fromAddress || readStorage(LANGUAGE_KEY) || (usedDutchApp ? 'nl' : fromBrowser);
  return found === 'nl' ? 'nl' : 'en';
}

// Storage can be blocked, for example in a private window. The pages also work without it.
export function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Nothing to do: it is only not remembered.
  }
}

export const rememberLanguage = () => writeStorage(LANGUAGE_KEY, language);

export function t(english, dutch) {
  return language === 'nl' ? dutch : english;
}

// Shows the page in this language, except for the parts that a script makes.
export function showLanguage(newLanguage) {
  language = newLanguage;
  document.documentElement.lang = language;
  for (const element of document.querySelectorAll('[data-nl], [data-en]')) {
    element.dataset.nl ??= element.innerHTML;
    element.dataset.en ??= element.innerHTML;
    element.innerHTML = element.dataset[language];
  }
  for (const image of document.querySelectorAll('[data-src-nl]')) {
    image.dataset.srcEn ??= image.src;
    image.dataset.altEn ??= image.alt;
    image.src = t(image.dataset.srcEn, image.dataset.srcNl);
    image.alt = t(image.dataset.altEn, image.dataset.altNl);
  }
  for (const button of document.querySelectorAll('[data-language]')) {
    button.setAttribute('aria-pressed', button.dataset.language === language);
  }
}

// The buttons in the header. onChoice: what else has to change on this page.
export function startLanguageButtons(onChoice = () => {}) {
  for (const button of document.querySelectorAll('[data-language]')) {
    button.onclick = () => {
      if (button.dataset.language === language) return;
      showLanguage(button.dataset.language);
      rememberLanguage();
      onChoice();
    };
  }
}
