import type { MotionKind, MotionPreset } from '@polprog/native-ui';
import { useLocalized, type DocsLanguage } from '../../../shared/docsGlobals';
import type { Playback } from './motionSettings';

interface KindCopy {
  title: string;
  what: string;
}

export interface MotionCopy {
  settingsLabel: string;
  character: string;
  characters: Record<MotionPreset, string>;
  speed: string;
  speedHint: string;
  playback: string;
  playbacks: Record<Playback, string>;
  reset: string;
  playAll: string;
  reduced: string;
  kinds: Record<MotionKind, KindCopy>;
  bounce: string;
  softly: string;
  past: (percent: number) => string;
  play: (kind: string) => string;
  playShort: string;
  curveLabel: (kind: string, durationMs: number, landing: string) => string;
  codeTitle: string;
  codeLead: string;
  demo: {
    hold: string;
    amount: string;
    guests: string;
    period: string;
    periods: ReadonlyArray<string>;
    tasks: ReadonlyArray<string>;
    openSheet: string;
    openDialog: string;
    showToast: string;
    close: string;
    surfaceTitle: string;
    surfaceText: string;
    toastText: string;
    done: string;
    unread: string;
    code: string;
    question: string;
    answer: string;
    progress: string;
  };
}

const ENGLISH: MotionCopy = {
  settingsLabel: 'Motion settings',
  character: 'Character',
  characters: { calm: 'Calm', balanced: 'Balanced', lively: 'Lively' },
  speed: 'Speed',
  speedHint: 'Divides the time of every move, so 2 is twice as fast',
  playback: 'Playback on this page',
  playbacks: { real: 'Real', slow: '4× slower', slowest: '10× slower' },
  reset: 'Reset',
  playAll: 'Play everything',
  reduced:
    'Your system or the Accessibility menu asks for less motion, so changes are shown at once. The code below still has your settings.',
  kinds: {
    touch: { title: 'Touch', what: 'Answers a finger: a pressed button, the thumb of a slider.' },
    slide: { title: 'Slide', what: 'Goes from one place to another: a mark, a row of a list.' },
    surface: { title: 'Surface', what: 'Comes in over the screen: a sheet, a dialog, a toast.' },
    pop: { title: 'Pop', what: 'Small and short: a check mark, a digit, a badge.' },
    grow: { title: 'Grow', what: 'Changes its size: a section that opens, a bar that fills.' },
  },
  bounce: 'Bounce',
  softly: 'Lands softly',
  past: (percent) => `Swings ${percent}% past its end`,
  play: (kind) => `Play: ${kind}`,
  playShort: 'Play',
  curveLabel: (kind, durationMs, landing) => `${kind}, ${durationMs} ms. ${landing}.`,
  codeTitle: 'Your motion',
  codeLead: 'Only what differs from the chosen character. It works next to any theme.',
  demo: {
    hold: 'Press and hold',
    amount: 'Amount',
    guests: 'Guests',
    period: 'Period',
    periods: ['Day', 'Week', 'Month'],
    tasks: ['Water the plants', 'Pay the rent', 'Call the dentist'],
    openSheet: 'Open a sheet',
    openDialog: 'Open a dialog',
    showToast: 'Show a toast',
    close: 'Close',
    surfaceTitle: 'This is how it arrives',
    surfaceText: 'Close it and open it again to compare the settings.',
    toastText: 'Changes saved',
    done: 'Done',
    unread: 'Unread',
    code: 'Code',
    question: 'When does it arrive?',
    answer: 'In two working days, between 8 and 16.',
    progress: 'Saved for the trip',
  },
};

const POLISH: MotionCopy = {
  settingsLabel: 'Ustawienia ruchu',
  character: 'Charakter',
  characters: { calm: 'Spokojny', balanced: 'Zrównoważony', lively: 'Żywy' },
  speed: 'Szybkość',
  speedHint: 'Dzieli czas każdego ruchu, więc 2 to dwa razy szybciej',
  playback: 'Odtwarzanie na tej stronie',
  playbacks: { real: 'Zwykłe', slow: '4× wolniej', slowest: '10× wolniej' },
  reset: 'Przywróć',
  playAll: 'Odtwórz wszystko',
  reduced:
    'Twój system albo menu Accessibility prosi o mniej ruchu, więc zmiany widać od razu. Kod poniżej nadal ma Twoje ustawienia.',
  kinds: {
    touch: { title: 'Dotyk', what: 'Odpowiada palcowi: naciśnięty przycisk, gałka suwaka.' },
    slide: {
      title: 'Przesunięcie',
      what: 'Przechodzi z miejsca na miejsce: znacznik, wiersz listy.',
    },
    surface: { title: 'Powierzchnia', what: 'Wchodzi nad ekran: arkusz, okno, toast.' },
    pop: { title: 'Wyskok', what: 'Mały i krótki: znacznik wyboru, cyfra, licznik.' },
    grow: { title: 'Wzrost', what: 'Zmienia rozmiar: otwierana sekcja, wypełniany pasek.' },
  },
  bounce: 'Sprężystość',
  softly: 'Ląduje miękko',
  past: (percent) => `Przelatuje ${percent}% za koniec`,
  play: (kind) => `Odtwórz: ${kind}`,
  playShort: 'Odtwórz',
  curveLabel: (kind, durationMs, landing) => `${kind}, ${durationMs} ms. ${landing}.`,
  codeTitle: 'Twój ruch',
  codeLead: 'Tylko to, co różni się od wybranego charakteru. Działa z każdym motywem.',
  demo: {
    hold: 'Naciśnij i przytrzymaj',
    amount: 'Kwota',
    guests: 'Goście',
    period: 'Okres',
    periods: ['Dzień', 'Tydzień', 'Miesiąc'],
    tasks: ['Podlej kwiaty', 'Zapłać czynsz', 'Zadzwoń do dentysty'],
    openSheet: 'Otwórz arkusz',
    openDialog: 'Otwórz okno',
    showToast: 'Pokaż toast',
    close: 'Zamknij',
    surfaceTitle: 'Tak się pojawia',
    surfaceText: 'Zamknij i otwórz ponownie, aby porównać ustawienia.',
    toastText: 'Zapisano zmiany',
    done: 'Gotowe',
    unread: 'Nieprzeczytane',
    code: 'Kod',
    question: 'Kiedy to dotrze?',
    answer: 'W dwa dni robocze, między 8 a 16.',
    progress: 'Odłożone na wyjazd',
  },
};

export const MOTION_COPY: Record<DocsLanguage, MotionCopy> = { en: ENGLISH, pl: POLISH };

export function useMotionCopy(): MotionCopy {
  return useLocalized(MOTION_COPY);
}

/** What a bounce means for the eye. */
export function landingText(copy: MotionCopy, percent: number): string {
  return percent === 0 ? copy.softly : copy.past(percent);
}
