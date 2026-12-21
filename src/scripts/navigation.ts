import { anchorTravel, destination } from './anchor-scroll';

export function initNavigation() {
  const header = document.querySelector<HTMLElement>('.hero .site-head');
  const nav = header?.querySelector('nav');
  const sheet = document.querySelector<HTMLElement>('.hero-sheet');
  if (!header || !nav || !sheet) return;

  const compact = matchMedia('(max-width: 47.99rem)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // Każdy odnośnik rozpoczyna rozdział, który trwa aż do kolejnego.
  // Dodatkowy blok treści nie może wygasić klawisza pomiędzy nimi.
  const chapters = Array.from(nav.querySelectorAll('a')).flatMap(link => {
    const section = document.getElementById(link.hash.slice(1));
    return section ? [{ link, section, top: 0, x: 0, scale: 1 }] : [];
  });
  let current: HTMLAnchorElement | undefined;
  let resized = true;
  let fold = -1;
  let floating = false;
  let closeAt = 0;
  let pageHeight = 0;
  let lastRead = '';
  let frame = 0;

  const draw = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    const progress = Math.min(1, Math.max(0, scrollY / Math.min(320, innerHeight * 0.4)));
    const next = !compact.matches ? 0 : reduced.matches ? Number(scrollY > 0) : 1 - (1 - progress) ** 3;
    // Pozycje rozdziałów nie zmieniają się przy przewijaniu. Pomiar
    // wykonujemy po zmianie układu, zanim zaczniemy zapisywać style.
    if (resized) {
      closeAt = sheet.offsetHeight - nav.offsetHeight - 2 * parseFloat(getComputedStyle(header).paddingTop);
      pageHeight = document.documentElement.scrollHeight;
      // Stała szerokość klawisza. W ruchu zmienia się tylko jego transformacja.
      const keyStyle = getComputedStyle(nav, '::before');
      const keyWidth = parseFloat(keyStyle.width);
      const pad = -parseFloat(keyStyle.left);
      for (const chapter of chapters) {
        chapter.top = chapter.section.getBoundingClientRect().top + scrollY;
        chapter.x = chapter.link.offsetLeft;
        chapter.scale = (chapter.link.offsetWidth + 2 * pad) / keyWidth;
      }
    }
    const remaining = closeAt - scrollY;
    const detached = remaining <= (floating ? 10 : 0);
    const line = scrollY + innerHeight * 0.32;
    const bottom = pageHeight - innerHeight - scrollY;
    const target = destination?.closest('main > section');
    let index = chapters.findIndex(({ section }) => section === target);
    if (destination?.id === 'top') {
      // Powrót do logo nie powinien wciskać kolejno mijanych klawiszy.
      index = chapters.findIndex(({ link }) => link === current);
    } else if (index < 0) {
      index = bottom <= 1 ? chapters.length - 1
        : chapters.findLastIndex(({ top }) => top <= line);
    }
    const active = chapters[index]?.link;
    const reading = active && !destination && detached && !reduced.matches;
    let read = 0;
    if (reading) {
      const start = chapters[index].top;
      const end = chapters[index + 1]?.top ?? bottom + line;
      read = Math.min(1, Math.max(0, (line - start) / Math.max(1, end - start)));
    }

    if (detached !== floating) {
      floating = detached;
      header.toggleAttribute('data-floating', floating);
    }
    if (next !== fold) {
      fold = next;
      header.style.setProperty('--fold', String(fold));
    }
    const amount = read.toFixed(3);
    if (active && (current !== active || amount !== lastRead)) {
      active.style.setProperty('--read', amount);
      lastRead = amount;
    }
    if (current === active && !resized) return;
    resized = false;
    if (current !== active) current?.removeAttribute('aria-current');
    current = active;
    if (active) {
      const key = chapters[index];
      active.setAttribute('aria-current', 'location');
      nav.style.setProperty('--key-x', key.x + 'px');
      nav.style.setProperty('--key-scale', String(key.scale));
    }
  };

  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  const observer = new ResizeObserver(() => {
    resized = true;
    schedule();
  });
  observer.observe(nav);
  observer.observe(sheet);
  for (const { section } of chapters) observer.observe(section);
  anchorTravel.addEventListener('change', schedule);
  window.addEventListener('scroll', draw, { passive: true });
  window.addEventListener('resize', () => {
    resized = true;
    schedule();
  });
  reduced.addEventListener('change', schedule);
  document.fonts.ready.then(() => {
    resized = true;
    schedule();
  });
  draw();
}
