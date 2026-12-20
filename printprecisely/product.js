const url = new URL(location.href);
const requested = url.searchParams.get('lang') || navigator.language;
const locale = requested.toLowerCase().split('-')[0];
const lang = Object.hasOwn(translations, locale) ? locale : 'es';
const copy = translations[lang];

document.documentElement.lang = lang;
if (lang !== 'es') {
  document.title = copy.title;
  document.querySelector('meta[name=description]').content = copy.description;
  for (const element of document.querySelectorAll('[data-copy]')) {
    const text = copy[element.dataset.copy];
    if (element instanceof HTMLImageElement) element.alt = text;
    else element.textContent = text;
  }
  for (const link of document.querySelectorAll('[data-page]')) {
    link.href = link.dataset.page + '-' + lang + '.html';
  }
  document.querySelector('[data-screen=iphone]').src = 'screens/' + lang + '-iphone.webp';
}

const canonical = document.querySelector('link[rel=canonical]');
canonical.href = new URL('?lang=' + lang, canonical.href).href;
for (const link of document.querySelectorAll('a.brand')) {
  link.href = lang === 'es' ? '../?lang=es' : '../?lang=en';
}

const preview = document.querySelector('#preview img');
const steps = [...document.querySelectorAll('[data-step]')];
const initialAlt = preview.alt;

function showStep(selected) {
  const name = selected.dataset.step;
  for (const button of steps) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  preview.src = 'screens/' + lang + '-' + name + '.webp';
  preview.alt = name === 'layout' ? initialAlt : copy[name + 'Alt'];
  document.querySelector('#preview figcaption').textContent =
    selected.querySelector('[data-copy="' + name + 'Text"]').textContent;

  for (const link of document.querySelectorAll('.languages a')) {
    if (link.hreflang === lang) link.setAttribute('aria-current', 'true');
    const destination = new URL('?lang=' + link.hreflang, location.href);
    if (name !== 'layout') destination.searchParams.set('step', name);
    destination.hash = location.hash;
    link.href = destination.href;
  }
}

for (const button of steps) {
  button.addEventListener('click', () => {
    const destination = new URL(location.href);
    destination.searchParams.set('step', button.dataset.step);
    destination.hash = 'how';
    history.replaceState(null, '', destination);
    showStep(button);
  });
}

const selected = steps.find(button => button.dataset.step === url.searchParams.get('step'));
showStep(selected || steps[0]);
