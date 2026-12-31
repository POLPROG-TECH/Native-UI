import { FieldHint } from '../../src/components/FieldHint';
import { captureTheme, renderWithTheme, screen } from './test-utils';

const HINT = 'At least 12 characters';

describe('FieldHint', () => {
  describe('GIVEN a hint with an id and a style of the app', () => {
    describe('WHEN it renders', () => {
      it('THEN it is secondary text the control can point to, and the app style wins', async () => {
        const theme = await captureTheme();
        const marginTop = theme.components.fieldHint.marginTop + 1;
        await renderWithTheme(<FieldHint hint={HINT} nativeID="hint" style={{ marginTop }} />);

        const hint = screen.getByText(HINT);

        expect(hint).toHaveStyle({ color: theme.colors.textSecondary, marginTop });
        expect(hint.props.nativeID).toBe('hint');
      });
    });
  });
});
