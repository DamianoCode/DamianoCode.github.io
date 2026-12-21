// Pełna droga bez przeskoku. Łagodny start i koniec, mniejsza prędkość
// w środku długich przejazdów niż przy krzywej sześciennej.
const ease = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;

export const anchorTravel = new EventTarget();
export let destination: Element | null = null;

function setDestination(target: Element | null) {
  if (target === destination) return;
  destination = target;
  anchorTravel.dispatchEvent(new Event('change'));
}

/**
 * Mierzymy położenie w układzie, nie aktualne położenie przyklejonej karty pod następnymi arkuszami.
 * Wyłączenie sticky i jego przywrócenie odbywa się przed narysowaniem klatki.
 */
function targetY(target: Element) {
  if (target.id === 'top') return 0;
  const sticky: { element: HTMLElement; value: string; priority: string }[] = [];
  try {
    for (let element: Element | null = target; element; element = element.parentElement) {
      if (!(element instanceof HTMLElement) || getComputedStyle(element).position !== 'sticky') continue;
      sticky.push({
        element,
        value: element.style.getPropertyValue('position'),
        priority: element.style.getPropertyPriority('position'),
      });
      element.style.setProperty('position', 'static', 'important');
    }
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const y = target.getBoundingClientRect().top + window.scrollY - margin - padding;
    return Math.max(0, Math.min(y, document.documentElement.scrollHeight - window.innerHeight));
  } finally {
    for (const { element, value, priority } of sticky) {
      if (value) element.style.setProperty('position', value, priority);
      else element.style.removeProperty('position');
    }
  }
}

function hashTarget(hash: string) {
  // Starsze odnośniki do oferty prowadzą teraz do wspólnej sekcji kontaktu.
  if (hash === '#wspolpraca') return document.getElementById('kontakt');
  try {
    return hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
  } catch {
    return null;
  }
}

export function initAnchorScroll() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    setDestination(null);
    frame = 0;
  };
  for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const) {
    window.addEventListener(type, stop, { passive: true });
  }

  // Natywne wejście z hashem (także z podstrony) oraz Wstecz/Dalej wymagają tej samej korekty sticky.
  const alignHash = () => {
    stop();
    frame = requestAnimationFrame(() => {
      frame = 0;
      const target = hashTarget(location.hash);
      if (target) window.scrollTo({ top: targetY(target), behavior: 'instant' });
    });
  };
  window.addEventListener('hashchange', alignHash);
  if (document.readyState === 'complete') alignHash();
  else window.addEventListener('load', alignHash, { once: true });

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    // Menu linkuje do „/#kontakt”, żeby działało też z podstron; liczą się tylko kotwice na bieżącej stronie.
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!link || link.matches('.skip')) return;
    if (link.origin !== location.origin || link.pathname !== location.pathname || link.search !== location.search) return;
    const hash = link.hash;
    const target = hashTarget(hash);
    if (!target) return;

    event.preventDefault();
    stop();

    const vh = window.innerHeight;
    const end = targetY(target);
    const from = window.scrollY;
    const distance = end - from;
    const duration = Math.min(1650, 340 + 280 * Math.sqrt(Math.abs(distance) / vh));

    // Adres jak po zwykłym kliknięciu kotwicy, ale bez drugiego, natywnego skoku.
    if (location.hash !== hash) history.pushState(null, '', hash);
    // Z klawiatury (Enter daje kliknięcie z detail 0) fokus idzie za treścią, żeby Tab ruszał od celu.
    if (event.detail === 0) {
      if (!target.matches('a[href], button, input, select, textarea, [tabindex]')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }

    if (reduced.matches || Math.abs(distance) < 1) {
      window.scrollTo({ top: end, behavior: 'instant' });
      return;
    }

    setDestination(target);
    let previous: number | undefined;
    let elapsed = 0;
    const step = (now: number) => {
      // Po wolnej klatce wydłuż przejazd zamiast nadrabiać dystans skokiem.
      elapsed += Math.min(24, now - (previous ?? now));
      previous = now;
      const t = reduced.matches ? 1 : Math.min(1, elapsed / duration);
      window.scrollTo({ top: from + distance * ease(t), behavior: 'instant' });
      if (t < 1) {
        frame = requestAnimationFrame(step);
        return;
      }
      frame = 0;
      setDestination(null);
    };
    frame = requestAnimationFrame(step);
  });
}
