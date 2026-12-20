const url = new URL(location.href);
const requested = url.searchParams.get('lang') || navigator.language;
const lang = requested.toLowerCase().split('-')[0] === 'en' ? 'en' : 'es';
document.documentElement.lang = lang;

if (lang === 'en') {
  document.title = document.querySelector('title').dataset.en;
  for (const image of document.querySelectorAll('img[data-alt]')) {
    if (image.dataset.en) image.src = image.dataset.en;
    image.alt = image.dataset.alt;
  }
}

// Keep the chosen language when moving between AppsDelta pages.
for (const link of document.querySelectorAll('a[href]')) {
  if (link.dataset.en) {
    if (lang === 'en') link.href = link.dataset.en;
    continue;
  }
  const target = new URL(link.href);
  if (target.origin !== location.origin) continue;
  if (link.hreflang) {
    if (link.hreflang === lang) link.setAttribute('aria-current', 'true');
    target.search = location.search;
    target.searchParams.set('lang', link.hreflang);
    target.hash = location.hash;
  } else if (link.getAttribute('href').startsWith('#')) {
    continue;
  } else {
    target.searchParams.set('lang', lang);
  }
  link.href = target.href;
}

const filters = document.querySelector('.filters');
if (filters) {
  const buttons = [...filters.querySelectorAll('button')];
  const cards = document.querySelectorAll('[data-group]');
  function showGroup(group) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === group));
    }
    for (const card of cards) {
      card.hidden = group !== 'all' && card.dataset.group !== group;
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const group = button.dataset.filter;
      showGroup(group);
      const target = new URL(location.href);
      if (group === 'all') target.searchParams.delete('category');
      else target.searchParams.set('category', group);
      history.replaceState(null, '', target);
      for (const link of document.querySelectorAll('.languages a')) {
        target.searchParams.set('lang', link.hreflang);
        link.href = target.href;
      }
    });
  }
  const category = url.searchParams.get('category');
  if (buttons.some(button => button.dataset.filter === category)) showGroup(category);
  filters.hidden = false;
}
