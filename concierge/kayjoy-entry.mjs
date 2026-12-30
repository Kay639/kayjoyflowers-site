import { mount } from './widget.mjs';
import config from './kayjoy.mjs';

const host = document.querySelector('[data-concierge]');
if (host) {
  const artwork = Object.fromEntries(Object.entries(config.artwork)
    .map(([role, file]) => [role, new URL(file, import.meta.url).href]));
  mount(host, { ...config, artwork }, { review: host.hasAttribute('data-review') });
}
