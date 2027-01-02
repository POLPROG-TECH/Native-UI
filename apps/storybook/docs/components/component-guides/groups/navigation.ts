import type { GuidesOf } from '../guideTypes';

export const NAVIGATION_GUIDES: GuidesOf<'navigation'> = {
  HeaderBar: {
    en: {
      summary: 'The title of a screen with a way back and one action.',
      do: [
        'Name the screen the same way as the row or the tab that leads to it.',
        'Keep the right side for one action, such as an `IconButton`.',
      ],
      dont: [
        'Do not show a way back on the main screens of the tab bar.',
        'Do not put a second title right below it.',
      ],
    },
    pl: {
      summary: 'Tytuł ekranu z powrotem i jedną akcją.',
      do: [
        'Nazwij ekran tak samo jak wiersz albo zakładkę, która do niego prowadzi.',
        'Prawą stronę zostaw na jedną akcję, na przykład `IconButton`.',
      ],
      dont: [
        'Nie pokazuj powrotu na głównych ekranach paska zakładek.',
        'Nie dawaj drugiego tytułu tuż pod nim.',
      ],
    },
  },
  BottomTabBar: {
    en: {
      summary: 'Moves between the main areas of an app.',
      do: [
        'Use three to five tabs, always in the same order.',
        'Pass the bottom inset of the safe area in `safeBottomInset`.',
      ],
      dont: [
        'Do not use a tab for an action such as "Add".',
        'Do not hide the bar on screens one level deeper without a reason.',
      ],
    },
    pl: {
      summary: 'Przełącza główne części aplikacji.',
      do: [
        'Daj od trzech do pięciu zakładek, zawsze w tej samej kolejności.',
        'Przekaż dolny margines bezpiecznego obszaru w `safeBottomInset`.',
      ],
      dont: [
        'Nie rób z zakładki akcji takiej jak „Dodaj”.',
        'Nie ukrywaj paska na ekranach niżej bez powodu.',
      ],
    },
  },
  Tabs: {
    en: {
      summary: 'Switches between views of one screen.',
      do: [
        'Use tabs for sibling views that people compare or visit in any order.',
        'Turn on `scrollable` when the labels do not fit side by side.',
      ],
      dont: [
        'Do not use tabs for a setting with two or three values. That is a `SegmentedControl`.',
        'Do not use tabs as the main navigation. That is a `BottomTabBar`.',
      ],
    },
    pl: {
      summary: 'Przełącza widoki jednego ekranu.',
      do: [
        'Używaj ich do równorzędnych widoków, które ogląda się w dowolnej kolejności.',
        'Włącz `scrollable`, gdy etykiety nie mieszczą się obok siebie.',
      ],
      dont: [
        'Nie używaj ich do ustawienia z dwiema lub trzema wartościami. Od tego jest `SegmentedControl`.',
        'Nie rób z nich głównej nawigacji. Od tego jest `BottomTabBar`.',
      ],
    },
  },
};
