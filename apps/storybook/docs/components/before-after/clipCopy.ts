import type { DocsLanguage } from '../../../shared/docsGlobals';
import type { ClipId } from './clipList';

export interface ClipText {
  shows: string;
  before: string;
  now: string;
}

export interface BeforeAfterCopy {
  controlsLabel: string;
  play: string;
  pause: string;
  speedLabel: string;
  before: string;
  now: string;
  clipLabel: (name: string) => string;
  tryIt: string;
  tryItLabel: (name: string) => string;
  clips: Record<ClipId, ClipText>;
}

const ENGLISH: BeforeAfterCopy = {
  controlsLabel: 'Playback of the recordings',
  play: 'Play',
  pause: 'Pause',
  speedLabel: 'Speed',
  before: 'Before',
  now: 'Now',
  clipLabel: (name) => `${name}, before on the left and now on the right`,
  tryIt: 'Try it live',
  tryItLabel: (name) => `Try it live: ${name}`,
  clips: {
    toast: {
      shows: 'Three messages, a tap on an older one, a swipe.',
      before: 'A new message replaces the last one and jumps.',
      now: 'Messages stack, open on a tap and follow the finger.',
    },
    promise: {
      shows: 'A report on its way, then sent.',
      before: 'One message disappears, another one appears.',
      now: 'The same message turns into the result and changes its size.',
    },
    sheet: {
      shows: 'Close with a button, then by dragging the handle.',
      before: 'Starts late, and the dimmed page behind it vanishes at once.',
      now: 'Starts at once, follows the finger and fades together with the page behind it.',
    },
    select: {
      shows: 'Open the list, choose another option.',
      before: 'The list starts late and leaves in one step.',
      now: 'The list moves from the first frame and lands softly.',
    },
    modal: {
      shows: 'Open and confirm.',
      before: 'Only fades, and holds back before it closes.',
      now: 'Grows a little, rises into place and closes right away.',
    },
    confetti: {
      shows: 'One celebration.',
      before: 'Starts after a pause and falls from the top.',
      now: 'Two bursts from below. The paper slows down in the air, turns and falls.',
    },
    accordion: {
      shows: 'Open, close, and a second tap halfway.',
      before: 'The content jumps.',
      now: 'The section unfolds, and a second tap turns it back from where it is.',
    },
    skeleton: {
      shows: 'A list that loads.',
      before: 'The blocks fade in and out.',
      now: 'One light passes over the whole screen.',
    },
    checks: {
      shows: 'Select and clear.',
      before: 'The mark appears in one step.',
      now: 'The box fills and the check mark is drawn.',
    },
    field: {
      shows: 'An incomplete address.',
      before: 'The error appears in one step.',
      now: 'The error slides out from under the field while the border changes color.',
    },
    progress: {
      shows: 'Three changes of the value.',
      before: 'The bar and the dots jump.',
      now: 'The bar runs to the value, the dots stretch and change color.',
    },
    tooltip: {
      shows: 'The pointer comes and goes.',
      before: 'Appears and disappears in one step.',
      now: 'Grows out of its button and points at it with an arrow.',
    },
    switch: {
      shows: 'On and off.',
      before: 'The control of the browser, different in every system.',
      now: 'Its own switch in theme colors. The thumb stretches under the finger.',
    },
    slider: {
      shows: 'A drag there and back.',
      before: 'The thumb does not react to the touch.',
      now: 'The thumb grows under the finger and shows the value above it.',
    },
    tabs: {
      shows: 'Three changes, the last two quickly.',
      before: 'The line jumps.',
      now: 'The line stretches towards the chosen tab.',
    },
    segmented: {
      shows: 'Three changes.',
      before: 'The background jumps.',
      now: 'The background stretches, then closes around the choice. It can be dragged too.',
    },
    tabbar: {
      shows: 'Another tab.',
      before: 'The background grows slowly, the icon stands still.',
      now: 'The background and the icon grow together, at once.',
    },
    code: {
      shows: 'A code typed digit by digit.',
      before: 'The digits and the border jump.',
      now: 'The border closes around the next field, the digit grows in its place.',
    },
    loading: {
      shows: 'Saving, then back to the label.',
      before: 'The label and the spinner swap in one step.',
      now: 'The label gives way to the spinner, and the width stays the same.',
    },
    stepper: {
      shows: 'Two up, one down.',
      before: 'The number changes in one step.',
      now: 'The number rolls in the direction of the change.',
    },
    colors: {
      shows: 'One screen in the default theme and in Lumen.',
      before: 'Greens and flat surfaces.',
      now: 'Deep blue, cool grays and soft shadows in two layers. The default theme keeps its colors, Lumen takes one word.',
    },
    action: {
      shows: 'Open, then close with a tap on the page behind.',
      before: 'The dimmed page vanishes at once, the sheet slides away alone.',
      now: 'The sheet and the dimmed page leave together.',
    },
    prompt: {
      shows: 'Open and cancel.',
      before: 'Only fades, and holds back before it closes.',
      now: 'Moves the way Modal does.',
    },
    'slider-rtl': {
      shows: 'A layout from right to left.',
      before: 'The thumb runs away from the finger and from the filled part.',
      now: 'The thumb stays under the finger, at the end of the filled part.',
    },
    'wrong-code': {
      shows: 'A wrong code.',
      before: 'Only the border changes its color.',
      now: 'The row shakes once, weaker with every swing.',
    },
    press: {
      shows: 'Hold and let go.',
      before: 'The button bounces a little after the release, the chip only fades.',
      now: 'Both give way under the finger and spring back.',
    },
    marquee: {
      shows: 'A title longer than its place.',
      before: 'The end of the text is cut off.',
      now: 'The whole text can be read.',
    },
  },
};

const POLISH: BeforeAfterCopy = {
  controlsLabel: 'Odtwarzanie nagrań',
  play: 'Odtwórz',
  pause: 'Zatrzymaj',
  speedLabel: 'Tempo',
  before: 'Przed',
  now: 'Teraz',
  clipLabel: (name) => `${name}, po lewej przed zmianą, po prawej teraz`,
  tryIt: 'Wypróbuj na żywo',
  tryItLabel: (name) => `Wypróbuj na żywo: ${name}`,
  clips: {
    toast: {
      shows: 'Trzy komunikaty, dotknięcie starszego, przesunięcie.',
      before: 'Nowy komunikat podmienia poprzedni i przeskakuje.',
      now: 'Komunikaty układają się w stos, rozwijają po dotknięciu i idą za palcem.',
    },
    promise: {
      shows: 'Raport w trakcie wysyłania, potem wysłany.',
      before: 'Jeden komunikat znika, pojawia się drugi.',
      now: 'Ten sam komunikat zmienia się w wynik i płynnie dopasowuje rozmiar.',
    },
    sheet: {
      shows: 'Zamknięcie przyciskiem, potem pociągnięciem za uchwyt.',
      before: 'Rusza z opóźnieniem, a przyciemnienie znika od razu.',
      now: 'Rusza od razu, idzie za palcem i znika razem z przyciemnieniem.',
    },
    select: {
      shows: 'Otwarcie listy i wybór innej opcji.',
      before: 'Lista rusza z opóźnieniem i znika skokiem.',
      now: 'Lista rusza od pierwszej klatki i miękko się zatrzymuje.',
    },
    modal: {
      shows: 'Otwarcie i potwierdzenie.',
      before: 'Tylko się pojawia i zwleka z zamknięciem.',
      now: 'Lekko rośnie, unosi się na miejsce i zamyka od razu.',
    },
    confetti: {
      shows: 'Jedno odpalenie.',
      before: 'Rusza po pauzie i spada z góry.',
      now: 'Dwa wystrzały z dołu. Papierki hamują w powietrzu, obracają się i opadają.',
    },
    accordion: {
      shows: 'Otwarcie, zamknięcie i drugie dotknięcie w połowie ruchu.',
      before: 'Treść przeskakuje.',
      now: 'Sekcja się rozwija, a drugie dotknięcie zawraca ją z miejsca, w którym jest.',
    },
    skeleton: {
      shows: 'Ładowanie listy.',
      before: 'Bloki na zmianę bledną i ciemnieją.',
      now: 'Przez cały ekran przechodzi jedno światło.',
    },
    checks: {
      shows: 'Zaznaczanie i odznaczanie.',
      before: 'Znacznik pojawia się skokiem.',
      now: 'Pole się wypełnia, a ptaszek rysuje się kreską.',
    },
    field: {
      shows: 'Niepełny adres.',
      before: 'Błąd pojawia się skokiem.',
      now: 'Błąd wysuwa się spod pola, a obwódka płynnie zmienia kolor.',
    },
    progress: {
      shows: 'Trzy zmiany wartości.',
      before: 'Pasek i kropki przeskakują.',
      now: 'Pasek dochodzi do wartości, kropki rozciągają się i zmieniają kolor.',
    },
    tooltip: {
      shows: 'Najechanie i zjechanie myszą.',
      before: 'Pojawia się i znika skokiem.',
      now: 'Wyrasta z przycisku i wskazuje go strzałką.',
    },
    switch: {
      shows: 'Włączanie i wyłączanie.',
      before: 'Kontrolka przeglądarki, w każdym systemie inna.',
      now: 'Własny przełącznik w kolorach motywu. Gałka wydłuża się pod palcem.',
    },
    slider: {
      shows: 'Przeciągnięcie tam i z powrotem.',
      before: 'Gałka nie reaguje na chwyt.',
      now: 'Gałka rośnie pod palcem, a nad nią widać wartość.',
    },
    tabs: {
      shows: 'Trzy zmiany, dwie ostatnie szybko po sobie.',
      before: 'Kreska przeskakuje.',
      now: 'Kreska rozciąga się w stronę wybranej karty.',
    },
    segmented: {
      shows: 'Trzy zmiany.',
      before: 'Tło przeskakuje.',
      now: 'Tło rozciąga się i zbiega na wyborze. Można je też przeciągnąć.',
    },
    tabbar: {
      shows: 'Inna zakładka.',
      before: 'Tło rośnie powoli, ikona stoi w miejscu.',
      now: 'Tło i ikona rosną razem, od razu.',
    },
    code: {
      shows: 'Kod wpisywany cyfra po cyfrze.',
      before: 'Cyfry i obwódka przeskakują.',
      now: 'Obwódka zamyka się wokół następnego pola, a cyfra wyrasta na miejscu.',
    },
    loading: {
      shows: 'Zapis i powrót do napisu.',
      before: 'Napis i kółko podmieniają się skokiem.',
      now: 'Napis ustępuje kółku, a szerokość się nie zmienia.',
    },
    stepper: {
      shows: 'Dwa razy w górę, raz w dół.',
      before: 'Liczba zmienia się skokiem.',
      now: 'Liczba przewija się w stronę zmiany.',
    },
    colors: {
      shows: 'Jeden ekran w domyślnym motywie i w motywie Lumen.',
      before: 'Zieleń i płaskie powierzchnie.',
      now: 'Głęboki błękit, chłodne szarości i miękkie, dwuwarstwowe cienie. Domyślny motyw zachowuje swoje kolory, a Lumen włącza jedno słowo.',
    },
    action: {
      shows: 'Otwarcie i zamknięcie dotknięciem tła.',
      before: 'Przyciemnienie znika od razu, panel zjeżdża sam.',
      now: 'Panel i przyciemnienie znikają razem.',
    },
    prompt: {
      shows: 'Otwarcie i anulowanie.',
      before: 'Tylko się pojawia i zwleka z zamknięciem.',
      now: 'Porusza się tak samo jak Modal.',
    },
    'slider-rtl': {
      shows: 'Układ od prawej do lewej.',
      before: 'Gałka odjeżdża od palca i od wypełnienia.',
      now: 'Gałka zostaje pod palcem, na końcu wypełnienia.',
    },
    'wrong-code': {
      shows: 'Błędny kod.',
      before: 'Zmienia się tylko kolor obwódki.',
      now: 'Rząd raz się potrząsa, coraz słabiej.',
    },
    press: {
      shows: 'Przytrzymanie i puszczenie.',
      before: 'Przycisk lekko odbija po puszczeniu, a Chip tylko blednie.',
      now: 'Oba ustępują pod palcem i sprężyście wracają.',
    },
    marquee: {
      shows: 'Tytuł dłuższy niż jego miejsce.',
      before: 'Koniec tekstu jest ucięty.',
      now: 'Można przeczytać cały tekst.',
    },
  },
};

export const BEFORE_AFTER_COPY: Record<DocsLanguage, BeforeAfterCopy> = {
  en: ENGLISH,
  pl: POLISH,
};
