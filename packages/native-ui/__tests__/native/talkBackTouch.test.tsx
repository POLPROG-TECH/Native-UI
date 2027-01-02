import type { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { BottomTabBar } from '../../src/components/BottomTabBar';
import { Button } from '../../src/components/Button';
import { Checkbox } from '../../src/components/Checkbox';
import { Slider } from '../../src/components/Slider';
import { ThemedSwitch } from '../../src/components/switch/ThemedSwitch';
import { MarqueeText } from '../../src/primitives/MarqueeText';
import { renderWithTheme, screen } from './test-utils';

type TreeNode = NonNullable<ReturnType<typeof screen.toJSON>>;
type TreeChild = TreeNode['children'][number];

const ignore = () => {};

const TABS = [{ key: 'home', label: 'Home', icon: () => null }];

const CONTROLS: ReadonlyArray<[string, ReactElement]> = [
  ['Slider', <Slider value={0.5} onValueChange={ignore} accessibilityLabel="Volume" showValue />],
  ['Switch', <ThemedSwitch value isHeld={false} />],
  ['Checkbox', <Checkbox label="I agree" checked onChange={ignore} />],
  ['BottomTabBar', <BottomTabBar items={TABS} activeKey="home" onSelect={ignore} />],
  ['loading Button', <Button title="Save" loading onPress={ignore} />],
  ['MarqueeText', <MarqueeText text="Now playing" />],
];

function partsOf(node: TreeChild | null): TreeNode[] {
  if (node === null || typeof node === 'string') {
    return [];
  }

  return [node, ...(node.children ?? []).flatMap(partsOf)];
}

/** TalkBack finds nothing where the finger meets one of these, not even the control around it. */
function isUntouchable({ props }: TreeNode): boolean {
  return (
    props.pointerEvents === 'none' || StyleSheet.flatten(props.style)?.pointerEvents === 'none'
  );
}

describe('A finger that explores the screen with TalkBack', () => {
  describe.each(CONTROLS)('GIVEN a %s', (_name, control) => {
    describe('WHEN the finger comes over any part of it', () => {
      it('THEN no part hides the control', async () => {
        await renderWithTheme(control);

        expect(partsOf(screen.toJSON()).filter(isUntouchable)).toEqual([]);
      });
    });
  });

  describe('GIVEN a Button with a background of the app, which must not take touches', () => {
    describe('WHEN the finger comes over the background', () => {
      it('THEN a layer that can be touched lies over it', async () => {
        await renderWithTheme(
          <Button title="Save" onPress={ignore} renderBackground={() => <View />} />,
        );
        const parts = partsOf(screen.toJSON());
        const background = parts.findIndex(isUntouchable);
        const [, layer] = parts.slice(background + 1);

        expect(background).toBeGreaterThan(-1);
        expect(layer?.props).toMatchObject({ collapsable: false, style: { position: 'absolute' } });
      });
    });
  });
});
