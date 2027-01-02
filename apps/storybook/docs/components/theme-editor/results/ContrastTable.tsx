import type { ColorScheme } from '@polprog/native-ui';
import { ScrollableTable } from '../../../../shared/ScrollableTable';
import { SCHEME, type Scheme } from '../../../../shared/scheme';
import { useEditorCopy } from '../editorCopy';
import { CONTRAST_PAIRS, leastRatioOf, measurePair, type ContrastPairName } from './contrastPairs';

export interface SchemePair {
  light: ColorScheme;
  dark: ColorScheme;
}

interface ContrastTableProps {
  schemes: SchemePair;
  leastTextContrast: number;
}

const HUNDREDTHS = 100;
const DECIMALS = 2;
const SAMPLE_LETTERS = 'Aa';
const MODES: ReadonlyArray<Scheme> = Object.values(SCHEME);

const PAIR_NAMES = Object.keys(CONTRAST_PAIRS).filter(
  (name): name is ContrastPairName => name in CONTRAST_PAIRS,
);

/** Rounded down, so a pair that just misses its minimum never reads as passing. */
function ratioText(ratio: number): string {
  return `${(Math.floor(ratio * HUNDREDTHS) / HUNDREDTHS).toFixed(DECIMALS)}:1`;
}

interface RatioCellProps {
  name: ContrastPairName;
  colors: ColorScheme;
  least: number;
}

function RatioCell({ name, colors, least }: RatioCellProps) {
  const copy = useEditorCopy();
  const { front, back, ratio, isControl } = measurePair(name, colors);
  const isPassing = ratio >= least;

  return (
    <td>
      <span className="nui-editor-ratio" data-passing={isPassing}>
        <span
          className="nui-editor-pair"
          style={{ color: front, backgroundColor: back }}
          aria-hidden="true"
        >
          {isControl ? <span className="nui-editor-control" /> : SAMPLE_LETTERS}
        </span>
        {ratioText(ratio)}
        <span
          className="nui-editor-mark"
          role="img"
          aria-label={isPassing ? copy.passes : copy.fails}
        >
          {isPassing ? '✓' : '✕'}
        </span>
      </span>
    </td>
  );
}

export function ContrastTable({ schemes, leastTextContrast }: ContrastTableProps) {
  const copy = useEditorCopy();

  return (
    <ScrollableTable>
      <thead>
        <tr>
          <th scope="col">{copy.pair}</th>
          <th scope="col">{copy.least}</th>
          {MODES.map((mode) => (
            <th key={mode} scope="col">
              {copy.modes[mode]}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {PAIR_NAMES.map((name) => {
          const least = leastRatioOf(name, leastTextContrast);

          return (
            <tr key={name}>
              <th scope="row">{copy.pairs[name]}</th>
              <td>{least}:1</td>
              {MODES.map((mode) => (
                <RatioCell key={mode} name={name} colors={schemes[mode]} least={least} />
              ))}
            </tr>
          );
        })}
      </tbody>
    </ScrollableTable>
  );
}
