// Projekty z publicznych repozytoriów github.com/DamianoCode.

import type { Locale, Localized } from '../i18n';
import { getSubjects, mailto } from './profile';

export type ProjectId = 'placemates' | 'korepetytor' | 'widget' | 'claudius' | 'ecommerce';

/**
 * Waga projektu na stronie: główny ze zrzutem, szeroki ze zrzutami z laptopa i telefonu,
 * narzędzia do pracy z agentami, mniejszy wpis nad archiwum.
 */
export type ProjectTier = 'lead' | 'wide' | 'tool' | 'minor';

export interface ProjectLink {
  href: string;
  label: string;
  /** Link do repozytorium: dostaje dopisek z nazwą projektu dla czytnika ekranu i trafia do danych strukturalnych. */
  code?: boolean;
}

export interface Project {
  id: ProjectId;
  tier: ProjectTier;
  name: string;
  /** Krótka nazwa do nagłówka kolumny w tabeli umiejętności. */
  short: string;
  year: string;
  /** Rodzaj projektu, pokazywany obok roku. */
  kind: string;
  /** Projekt w budowie: krótka informacja obok roku. */
  status?: string;
  summary: string;
  detail: string;
  stack: string[];
  links: ProjectLink[];
  /** Stany produktu pokazane jako legenda (widżet: światła sygnalizatora). */
  states?: { tone: 'red' | 'amber' | 'green'; label: string; text: string }[];
}

const codeLabel: Localized = { pl: 'Kod', en: 'Code' };
const code = (href: string, locale: Locale): ProjectLink => ({ href, label: codeLabel[locale], code: true });

/** Projekty w danym języku; nazwy własne, lata i technologie są wspólne tam, gdzie się nie tłumaczą. */
const build = (locale: Locale): Project[] => {
  const pl = locale === 'pl';
  return [
    {
      id: 'placemates',
      tier: 'lead',
      name: 'PlaceMates',
      short: 'PlaceMates',
      year: '2026',
      kind: pl ? 'Aplikacja webowa i PWA' : 'Web app and PWA',
      summary: pl
        ? 'Na jednej mapie zbieracie ze znajomymi ulubione miejsca i planujecie wspólne wypady.'
        : 'Friends save their favourite places on a shared map and plan trips together.',
      detail: pl
        ? 'Dla każdej kategorii dobrałem inne kryteria. W kawiarni oceniacie kawę, klimat i ceny, a na punkcie widokowym sam widok i podejście. Oceny tego samego miejsca z kilku grup trafiają do jednego rankingu.'
        : 'I tailored the rating criteria to each category. Friends rate cafés on coffee, atmosphere and price, and viewpoints on the view and the climb. Ratings from different groups feed into a single ranking.',
      stack: ['Next.js 16', 'React 19', 'Supabase', 'PostGIS', 'Drizzle', 'MapLibre', 'Tailwind'],
      links: [
        { href: 'https://placemates.pl', label: 'placemates.pl' },
        code('https://github.com/DamianoCode/PlaceMates', locale),
      ],
    },
    {
      id: 'korepetytor',
      tier: 'wide',
      name: pl ? 'Asystent korepetytora' : 'Tutor assistant',
      short: pl ? 'Korepetytor' : 'Tutor',
      year: '2026',
      kind: pl ? 'Aplikacja webowa i PWA' : 'Web app and PWA',
      status: pl ? 'w budowie' : 'in progress',
      summary: pl
        ? 'Zamiast przepisywać notatki z lekcji angielskiego, korepetytor otwiera gotowy plan kolejnych zajęć.'
        : 'An English tutor opens the next lesson plan with unfinished work already in place.',
      detail: pl
        ? 'Aplikacja układa terminarz na osiem tygodni i przenosi niezrealizowane punkty na następną lekcję. Przed sprawdzianem jednym kliknięciem można dodać powtórkę na początek planu.'
        : 'The app schedules eight weeks of lessons and carries unfinished topics forward. Before a test, the tutor can add a review to the top of the plan in one click.',
      stack: ['Next.js 16', 'React 19', 'PostgreSQL', 'Drizzle', 'Better Auth', 'dnd-kit', 'Zod', 'Vitest', 'Tailwind'],
      // Repozytorium jest prywatne, więc zamiast kodu: prośba o pokaz.
      links: [{ href: mailto(getSubjects(locale).tutorDemo), label: pl ? 'Poproś o pokaz' : 'Ask for a demo' }],
    },
    {
      id: 'widget',
      tier: 'tool',
      name: pl ? 'Widżet Claude Code' : 'Claude Code widget',
      short: pl ? 'Widżet' : 'Widget',
      year: '2026',
      kind: pl ? 'Aplikacja na Windows' : 'Windows app',
      summary: pl
        ? 'Która sesja Claude Code czeka na odpowiedź? Wystarczy rzut oka na krawędź ekranu w Windows.'
        : 'Which Claude Code session needs a reply? A glance at the edge of the Windows desktop tells you.',
      detail: pl
        ? 'Widżet pokazuje zajętość kontekstu każdej sesji i prognozuje zużycie limitów na pięć godzin i na tydzień. Aktualizuje się automatycznie, pobierając tylko różnice.'
        : 'The widget tracks context usage for each session and projects usage against the five-hour and weekly limits. It downloads only the changes when updating.',
      states: pl
        ? [
            { tone: 'red', label: 'Czeka na Ciebie', text: 'zgoda albo odpowiedź' },
            { tone: 'amber', label: 'Pracuje', text: 'sesja jest w trakcie' },
            { tone: 'green', label: 'Gotowe', text: 'jest nowy wynik' },
          ]
        : [
            { tone: 'red', label: 'Waiting for you', text: 'an approval or an answer' },
            { tone: 'amber', label: 'Working', text: 'the session is running' },
            { tone: 'green', label: 'Done', text: 'there is a new result' },
          ],
      stack: ['C#', '.NET 10', 'WPF', 'Velopack', pl ? 'rozszerzenie VS Code w TypeScript' : 'VS Code extension in TypeScript'],
      links: [
        {
          href: 'https://github.com/DamianoCode/claude-widget/releases/latest',
          label: pl ? 'Pobierz instalator' : 'Download the installer',
        },
        code('https://github.com/DamianoCode/claude-widget', locale),
      ],
    },
    {
      id: 'claudius',
      tier: 'tool',
      name: 'Claudius',
      short: 'Claudius',
      year: '2026',
      kind: pl ? 'Wtyczka do Claude Code' : 'Claude Code plugin',
      summary: pl
        ? 'Wtyczka do Claude Code, która dobiera sposób pracy do ryzyka zmiany.'
        : 'A Claude Code plugin that matches the way of working to the risk of a change.',
      detail: pl
        ? 'Drobną poprawkę wprowadza od razu. Przy większej zmianie spisuje wymagania, dzieli pracę między czterech agentów na różnych modelach i zleca niezależny przegląd kodu.'
        : 'Small fixes go straight in. For larger changes, Claudius records requirements, splits the work among four agents on different models and requests an independent code review.',
      stack: ['Claude Code', pl ? 'podagenci' : 'subagents', pl ? 'hooki' : 'hooks', 'Node.js'],
      links: [code('https://github.com/DamianoCode/claudius', locale)],
    },
    {
      id: 'ecommerce',
      tier: 'minor',
      name: pl ? 'Panel sklepu internetowego' : 'Online store admin panel',
      short: 'E-commerce',
      year: '2023-2026',
      kind: pl ? 'Panel administracyjny' : 'Admin panel',
      summary: pl
        ? 'Panel administracyjny, z którego jeden właściciel prowadzi kilka sklepów.'
        : 'An admin panel from which one owner runs several stores.',
      detail: pl
        ? 'Produkty, kategorie, kolory, rozmiary, banery i zamówienia, każde z własną tabelą i formularzem. Logowanie przez Clerk, zdjęcia w Cloudinary, API dla sklepu po stronie klienta.'
        : 'Products, categories, colors, sizes, banners and orders, each with its own table and form. Sign-in through Clerk, images in Cloudinary, an API for the customer-facing store.',
      stack: ['Next.js 14', 'TypeScript', 'Prisma', 'PostgreSQL', 'Clerk', 'Zod', 'TanStack Table'],
      links: [code('https://github.com/DamianoCode/ecommerce-admin', locale)],
    },
  ];
};

const byLocale: Localized<Project[]> = { pl: build('pl'), en: build('en') };

export const getProjects = (locale: Locale) => byLocale[locale];

export interface ArchiveItem {
  name: string;
  year: string;
  what: string;
  href: string;
}

const archive: (Omit<ArchiveItem, 'what'> & { what: Localized })[] = [
  { name: 'next-blog', year: '2022', what: { pl: 'blog w Next.js', en: 'a blog in Next.js' }, href: 'https://github.com/DamianoCode/next-blog' },
  { name: 'react-todo-list', year: '2022', what: { pl: 'lista zadań w React', en: 'a to-do list in React' }, href: 'https://github.com/DamianoCode/react-todo-list' },
  { name: 'crud-app', year: '2021', what: { pl: 'aplikacja CRUD w Vue', en: 'a CRUD app in Vue' }, href: 'https://github.com/DamianoCode/crud-app' },
  { name: 'simple-cms', year: '2021', what: { pl: 'prosty CMS w PHP z logowaniem', en: 'a simple PHP CMS with sign-in' }, href: 'https://github.com/DamianoCode/simple-cms' },
  { name: 'weather-app-vue', year: '2021', what: { pl: 'pogoda w Vue', en: 'a weather app in Vue' }, href: 'https://github.com/DamianoCode/weather-app-vue' },
  { name: 'landing-page', year: '2021', what: { pl: 'landing page w HTML i Sass', en: 'a landing page in HTML and Sass' }, href: 'https://github.com/DamianoCode/landing-page' },
];

/** Wcześniejsze repozytoria, od najnowszych. */
export const getArchive = (locale: Locale): ArchiveItem[] => archive.map((a) => ({ ...a, what: a.what[locale] }));
