import type { Locale, Localized } from '../i18n';

interface Offer {
  title: string;
  text: string;
  outcome: string;
  proof: string;
}

/**
 * Sekcja „Agenci AI”: jak pracuję i co z tego mogę wdrożyć w zespole. Każda oferta mówi, co zostaje
 * w zespole po współpracy (`outcome`), i ma dowód z mojej codziennej pracy (`proof`).
 */
const aiWork: Localized<{ lead: string; offers: { repo: Offer; pilot: Offer; review: Offer } }> = {
  pl: {
    lead: 'Codziennie pracuję z Claude Code. Ustalam, co ma powstać, dobieram model i sprawdzam każdą zmianę. Tak mogę pomóc Twojemu zespołowi.',
    offers: {
      repo: {
        title: 'Claude Code w waszym repozytorium',
        text: 'Spisuję konwencje projektu i ustawiam automatyczne testy. Określam też, które pliki agent powinien przeczytać przed zadaniem.',
        outcome: 'Cały zespół korzysta z jednej konfiguracji zapisanej w repozytorium.',
        proof: 'W ten sam sposób przygotowuję własne projekty.',
      },
      pilot: {
        title: 'Pierwsze zadanie z agentem',
        text: 'Wybieramy jedno zadanie z backlogu. Wspólnie opisujemy wymagania, prowadzimy sesję i sprawdzamy zmiany w kodzie.',
        outcome: 'Przy kolejnym zadaniu zespół może już sam poprowadzić sesję.',
        proof: 'Gdy prowadzę kilka sesji równolegle, mój widżet pokazuje, która czeka na decyzję.',
      },
      review: {
        title: 'Niezależny przegląd kodu',
        text: 'Przy większych zmianach dzielę pracę między agentów. Osobny agent porównuje wynik z wymaganiami i szuka błędów.',
        outcome: 'Zespół może sam uruchamiać przegląd w swoim repozytorium.',
        proof: 'Tak działa Claudius, moja wtyczka do Claude Code.',
      },
    },
  },
  en: {
    lead: 'I work with Claude Code every day. I define the task, choose a model and review every change. Here’s how I can help your team.',
    offers: {
      repo: {
        title: 'Claude Code in your repository',
        text: 'I document project conventions, set up automated tests and specify which files the agent needs to read before starting a task.',
        outcome: 'Everyone on the team shares one configuration in the repository.',
        proof: 'I use the same setup in my own projects.',
      },
      pilot: {
        title: 'A first task with an agent',
        text: 'We pick a task from your backlog, write the requirements, guide the agent and review the code together.',
        outcome: 'Your team finishes the task and can repeat the process on the next one.',
        proof: 'When I run several sessions at once, my widget shows which one needs a decision.',
      },
      review: {
        title: 'Independent code review',
        text: 'For larger changes, I split the work across agents. A separate agent checks the result against the requirements and looks for bugs.',
        outcome: 'Your team can run the review directly in your repository.',
        proof: 'That is how Claudius, my Claude Code plugin, works.',
      },
    },
  },
};

export const getAiWork = (locale: Locale) => aiWork[locale];

/** Kroki, przez które przechodzi zmiana w Claudiusie. */
const flowSteps: Localized<{ name: string; text: string }[]> = {
  pl: [
    { name: 'Zadanie', text: 'opis tego, co ma się zmienić' },
    { name: 'Ocena ryzyka', text: 'drobna poprawka idzie od razu do kodu' },
    { name: 'Kontrakt', text: 'co ma powstać i jak to sprawdzić' },
    { name: 'Podagenci', text: 'implementacja i testy na modelach dobranych do pracy' },
    { name: 'Przegląd', text: 'niezależny, osobno pod kątem poprawności i zgodności' },
    { name: 'Raport', text: 'z historii gita, nie z pamięci agenta' },
  ],
  en: [
    { name: 'Task', text: 'a description of what should change' },
    { name: 'Risk check', text: 'a small fix goes straight to the code' },
    { name: 'Contract', text: 'what should be built and how to check it' },
    { name: 'Subagents', text: 'implementation and tests on models picked for the job' },
    { name: 'Review', text: 'independent, separately for correctness and for the spec' },
    { name: 'Report', text: 'from git history, not from the agent’s memory' },
  ],
};

export const getFlowSteps = (locale: Locale) => flowSteps[locale];
