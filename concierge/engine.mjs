const words = value => ' ' + value.normalize('NFKC').toLowerCase()
  .replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim() + ' ';

// Use conservative English inflections without collapsing unrelated words such as "me" and "media".
const stem = word => {
  if (word.length < 5) return word;
  if (word.endsWith('ies')) return word.slice(0, -3) + 'y';
  return word.replace(/(?:ing|ed|(?<!s)s)$/, '');
};

const canonical = value => words(value).split(' ').map(stem).join(' ');

export function createEngine(config) {
  const routes = config.routes.map(route => ({
    route,
    terms: [...new Set(route.terms.map(canonical))]
      .map(phrase => ({ phrase, weight: phrase.trim().split(' ').length })),
  }));
  const routesById = new Map(config.routes.map(route => [route.id, route]));
  const counts = new Map();

  function answer(route) {
    if (route.count !== false) counts.set(route.id, (counts.get(route.id) ?? 0) + 1);
    return {
      id: route.id,
      opening: config.voice?.[route.id],
      showSuggestions: route.showSuggestions === true,
      answer: route.answer,
      links: route.links ?? [],
      items: (route.items ?? []).map(id => config.items[id])
        .filter(item => item && ['available', 'coming_soon'].includes(item.status)),
      pathways: (route.choices ?? []).filter(choice => routesById.has(choice.route)),
    };
  }

  return {
    ask(question) {
      if (!question.trim()) return null;
      const query = canonical(question.slice(0, 300));
      let route = config.fallback;
      let bestScore = -Infinity;
      for (const candidate of routes) {
        const matched = candidate.terms.filter(term => query.includes(term.phrase));
        if (!matched.length) continue;
        const strongest = Math.max(...matched.map(term => term.weight));
        const score = (candidate.route.priority ?? 0) * 10 + strongest + Math.min(matched.length, 4) / 10;
        if (score > bestScore) {
          route = candidate.route;
          bestScore = score;
        }
      }
      return answer(route);
    },
    follow(routeId) {
      const route = routesById.get(routeId);
      return route ? answer(route) : null;
    },
    summary() {
      return Object.fromEntries(counts);
    },
  };
}

export function safeLink(value) {
  try {
    const url = new URL(value);
    if (url.username || url.password) return null;
    return ['https:', 'mailto:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}
