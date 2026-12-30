import { createEngine, safeLink } from './engine.mjs';

const make = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
};

function button(text, className) {
  const node = make('button', text, className);
  node.type = 'button';
  return node;
}

function appendLink(parent, label, destination) {
  const href = safeLink(destination);
  if (!href) return;
  const link = make('a', label);
  link.href = href;
  parent.append(link);
}

function portrait(src, className, alt = '') {
  const image = make('img', '', className);
  image.src = src;
  image.alt = alt;
  image.decoding = 'async';
  return image;
}

function renderItem(item, config) {
  const card = make('article', '', 'item');
  const artwork = safeLink(item.image_url || config.fallbackArtwork);
  if (artwork?.startsWith('https:')) {
    const image = make('img', '', 'artwork');
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.referrerPolicy = 'no-referrer';
    image.src = artwork;
    card.append(image);
  }
  card.append(make('h3', item.name), make('p', item.description));
  if (item.status === 'coming_soon') card.append(make('p', 'Coming soon', 'price'));
  if (item.price) card.append(make('p', item.price, 'price'));
  const links = make('div', '', 'links');
  appendLink(links, 'Details', item.detail_url);
  if (item.status === 'available') {
    if (item.access_url && item.access_url !== item.detail_url) appendLink(links, 'Open', item.access_url);
    if (item.purchase_url) appendLink(links, 'View checkout', item.purchase_url);
  }
  card.append(links);
  return card;
}

export function mount(host, config, { review = false } = {}) {
  const engine = createEngine(config);
  const root = host.attachShadow({ mode: 'open' });
  const style = make('link');
  style.rel = 'stylesheet';
  style.href = new URL('./widget.css', import.meta.url).href;
  const theme = make('link');
  theme.rel = 'stylesheet';
  theme.href = new URL(config.theme, import.meta.url).href;

  const opener = button('', 'launcher');
  opener.append(make('span', config.launcher, 'launcher-label'));
  if (config.artwork?.avatar) opener.prepend(portrait(config.artwork.avatar, 'launcher-avatar'));
  opener.setAttribute('aria-expanded', 'false');
  opener.setAttribute('aria-controls', 'keeper-panel');
  const panel = make('section', '', 'panel');
  panel.id = 'keeper-panel';
  panel.hidden = true;
  panel.setAttribute('aria-labelledby', 'keeper-title');
  const header = make('header', '', 'header');
  const heading = make('div', '', 'heading');
  const title = make('h2', config.heading ?? config.name);
  heading.append(title);
  if (config.subtitle) heading.append(make('p', config.subtitle));
  title.id = 'keeper-title';
  title.tabIndex = -1;
  const close = button('×', 'close');
  close.setAttribute('aria-label', 'Close concierge');
  if (config.artwork?.avatar) header.append(portrait(config.artwork.avatar, 'header-avatar'));
  header.append(heading, close);

  const body = make('div', '', 'body');
  const intro = make('div', '', 'intro');
  if (config.artwork?.welcome) intro.append(portrait(config.artwork.welcome, 'welcome-art'));
  intro.append(make('p', config.welcome, 'welcome'));
  const shortcuts = make('div', '', 'shortcuts');
  const response = make('div', '', 'response');
  response.setAttribute('aria-live', 'polite');
  response.setAttribute('aria-atomic', 'true');
  body.append(intro, response, shortcuts);

  const form = make('form');
  const field = make('input');
  field.id = 'keeper-question';
  field.type = 'text';
  field.maxLength = 300;
  field.autocomplete = 'off';
  field.placeholder = config.placeholder ?? 'Ask a question';
  field.setAttribute('aria-label', 'Your question');
  field.required = true;
  const send = make('button', 'Ask', 'send');
  send.type = 'submit';
  const row = make('div', '', 'input-row');
  row.append(field, send);
  const privacy = make('p', config.privacy, 'privacy');
  form.append(row, privacy);

  const stats = make('pre');
  if (review) {
    const details = make('details');
    details.append(make('summary', 'Preview topic counts'), stats);
    form.append(details);
    stats.textContent = 'No questions yet.';
  }
  panel.append(header, body, form);
  root.append(style, theme, opener, panel);

  function setOpen(open) {
    panel.hidden = !open;
    opener.hidden = open;
    opener.setAttribute('aria-expanded', String(open));
    (open ? title : opener).focus();
  }

  function showStart() {
    response.replaceChildren();
    intro.hidden = false;
    shortcuts.hidden = false;
    shortcuts.querySelector('button')?.focus();
    body.scrollTop = 0;
  }

  function render(result, from = null, moveFocus = false) {
    if (!result) return;
    shortcuts.hidden = !result.showSuggestions;
    intro.hidden = true;
    const change = button(from ? 'Back to pathways' : 'Choose another topic', 'back');
    change.addEventListener('click', () => {
      if (from) render(engine.follow(from), null, true);
      else showStart();
    });
    response.replaceChildren();
    if (!result.showSuggestions) response.append(change);
    if (result.opening) response.append(make('p', result.opening, 'answer opening'));
    if (result.answer) response.append(make('p', result.answer, 'answer'));
    if (result.pathways.length) {
      const choices = make('div', '', 'pathways');
      for (const choice of result.pathways) {
        const option = button(choice.label, 'pathway');
        if (choice.icon) {
          const icon = make('span', choice.icon, 'pathway-icon');
          icon.setAttribute('aria-hidden', 'true');
          option.prepend(icon);
        }
        option.addEventListener('click', () => render(engine.follow(choice.route), result.id, true));
        choices.append(option);
      }
      response.append(choices);
    }
    const links = make('div', '', 'links');
    for (const link of result.links) appendLink(links, link.label, link.url);
    response.append(links, ...result.items.map(item => renderItem(item, config)));
    if (moveFocus) change.focus({ preventScroll: true });
    body.scrollTop = 0;
    if (review) stats.textContent = JSON.stringify(engine.summary(), null, 2);
  }

  for (const suggestion of config.suggestions) {
    const shortcut = button(suggestion);
    shortcut.addEventListener('click', () => render(engine.ask(suggestion), null, true));
    shortcuts.append(shortcut);
  }
  opener.addEventListener('click', () => setOpen(true));
  close.addEventListener('click', () => setOpen(false));
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape') setOpen(false);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    render(engine.ask(field.value));
    field.value = '';
  });
}
