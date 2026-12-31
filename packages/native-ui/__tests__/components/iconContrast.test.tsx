import type { ReactElement } from 'react';
import { ActionTile } from '../../src/components/ActionTile';
import { SettingsRow } from '../../src/components/SettingsRow';
import type { IconRenderProps } from '../../src/primitives/iconSlot';
import { contrastRatio } from '../../src/tokens/colorUtils';
import { NON_TEXT_CONTRAST } from '../../src/tokens/controlColors';
import { captureTheme, renderWithTheme } from '../test-utils';

type RenderIcon = (props: IconRenderProps) => null;

const ROWS: [string, (icon: RenderIcon) => ReactElement][] = [
  [
    'ActionTile with the error tone',
    (icon) => <ActionTile label="Delete" tone="error" icon={icon} onPress={() => {}} />,
  ],
  [
    'a destructive SettingsRow',
    (icon) => <SettingsRow label="Delete" destructive icon={icon} onPress={() => {}} />,
  ],
];

describe('icons on a tinted fill', () => {
  describe.each(ROWS)('GIVEN %s in the dark theme', (_name, renderRow) => {
    describe('WHEN its icon is drawn', () => {
      it('THEN the icon reaches 3:1 on the tint', () => {
        const config = { colorMode: 'dark' } as const;
        const { errorLight } = captureTheme(config).colors;
        const contrasts: number[] = [];

        renderWithTheme(
          renderRow(({ color }) => {
            contrasts.push(contrastRatio(color, errorLight));

            return null;
          }),
          { config },
        );

        expect(contrasts).not.toEqual([]);
        expect(Math.min(...contrasts)).toBeGreaterThanOrEqual(NON_TEXT_CONTRAST);
      });
    });
  });
});
