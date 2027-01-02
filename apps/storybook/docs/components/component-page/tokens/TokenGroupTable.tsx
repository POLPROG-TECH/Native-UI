import type { Theme } from '@polprog/native-ui';
import { ScrollableTable } from '../../../../shared/ScrollableTable';
import { InlineCode } from '../InlineCode';
import { usePageCopy } from '../pageCopy';
import type { TokenGroup } from './componentTokens';
import { tokenRowsOf, tokenValueText, type TokenRow } from './tokenRows';

/** A longer list starts closed, so the examples below stay within reach. */
const OPEN_UP_TO = 14;

function TokenTableRow({ row }: { row: TokenRow }) {
  const { notSet } = usePageCopy();

  return (
    <tr>
      <th scope="row">
        <code>{row.token}</code>
        {row.note === '' ? null : (
          <p lang="en">
            <InlineCode text={row.note} />
          </p>
        )}
      </th>
      <td>{tokenValueText(row) ?? notSet}</td>
    </tr>
  );
}

export function TokenGroupTable({ group, theme }: { group: TokenGroup; theme: Theme }) {
  const copy = usePageCopy();
  const rows = tokenRowsOf(group, theme);

  return (
    <details className="nui-tokens-group" open={rows.length <= OPEN_UP_TO}>
      <summary>
        <code>components.{group.key}</code>
        <span>{copy.groupSize(rows.length)}</span>
      </summary>
      <ScrollableTable>
        <thead>
          <tr>
            <th scope="col">{copy.token}</th>
            <th scope="col">{copy.value}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <TokenTableRow key={row.token} row={row} />
          ))}
        </tbody>
      </ScrollableTable>
    </details>
  );
}
