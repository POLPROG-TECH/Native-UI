import { useState } from 'react';
import { Dimensions, StyleSheet, Text, TextInput } from 'react-native';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { act, fireEvent, renderWithTheme, screen } from './test-utils';

const PHONE = { width: 390, height: 844, scale: 3, fontScale: 1 };
const LANDSCAPE = { width: 844, height: 390, scale: 3, fontScale: 1 };

function DraftField() {
  const [draft, setDraft] = useState('');

  return (
    <>
      <TextInput testID="draft" value={draft} onChangeText={setDraft} />
      <Text>{`Draft: ${draft}`}</Text>
    </>
  );
}

function resizeWindow(window: typeof PHONE) {
  return act(() => Dimensions.set({ window, screen: window }));
}

function columnStyle() {
  const [column] = screen.getByTestId('screen').children;

  if (!column || typeof column === 'string') {
    throw new Error('the container is expected to hold one view');
  }

  return StyleSheet.flatten(column.props.style);
}

describe('ScreenContainer (real React Native renderer)', () => {
  const original = Dimensions.get('window');

  afterEach(async () => {
    await resizeWindow({ ...PHONE, ...original });
  });

  describe('GIVEN a phone in portrait with text typed into a field', () => {
    describe('WHEN the phone is rotated past the maximum content width', () => {
      it('THEN the typed text is still there', async () => {
        await resizeWindow(PHONE);
        await renderWithTheme(
          <ScreenContainer testID="screen">
            <DraftField />
          </ScreenContainer>,
        );
        await fireEvent.changeText(screen.getByTestId('draft'), 'Dinner 120 zł');

        await resizeWindow(LANDSCAPE);

        expect(screen.getByText('Draft: Dinner 120 zł')).toBeOnTheScreen();
      });
    });
  });

  describe('GIVEN a window wider than the maximum content width', () => {
    describe('WHEN a screen lays out its children with `style`', () => {
      it('THEN the centered column fills the height and uses that layout', async () => {
        await resizeWindow(LANDSCAPE);
        await renderWithTheme(
          <ScreenContainer testID="screen" style={{ justifyContent: 'space-between', gap: 8 }}>
            <Text>Body</Text>
          </ScreenContainer>,
        );

        expect(columnStyle()).toMatchObject({ flex: 1, justifyContent: 'space-between', gap: 8 });
        expect(screen.getByTestId('screen')).toHaveStyle({ alignItems: 'center' });
      });
    });
  });
});
