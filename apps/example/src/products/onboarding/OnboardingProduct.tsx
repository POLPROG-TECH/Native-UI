import {
  brandTheme,
  Button,
  ConfettiOverlay,
  NativeUIProvider,
  PaginationDots,
  useTheme,
  VStack,
  type NativeUIConfig,
} from '@polprog/native-ui';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Animated, { FadeInLeft, FadeInRight, FadeOut } from 'react-native-reanimated';
import { FlowFrame } from '../shared/FlowFrame';
import type { ProductProps } from '../shared/productProps';
import { ThemedStatusBar } from '../shared/ThemedStatusBar';
import { useAllowedMotion } from '../shared/useAllowedMotion';
import { InterestsPage } from './InterestsPage';
import { LookPage } from './LookPage';
import {
  FIRST_BRAND,
  LEAST_INTERESTS,
  MODE,
  PAGE,
  PAGES,
  type Choices,
  type ChoicesProps,
  type Page,
} from './onboarding';
import { ReadyPage } from './ReadyPage';
import { WelcomePage } from './WelcomePage';

const LAST_INDEX = PAGES.length - 1;

function PageContent({ page, ...props }: ChoicesProps & { page: Page }) {
  switch (page) {
    case PAGE.welcome:
      return <WelcomePage />;
    case PAGE.interests:
      return <InterestsPage {...props} />;
    case PAGE.look:
      return <LookPage {...props} />;
    case PAGE.ready:
      return <ReadyPage choices={props.choices} />;
  }
}

interface PageSlideProps extends ChoicesProps {
  page: Page;
  isForward: boolean;
}

/**
 * The page that leaves lies over the one that comes, so neither pushes the other away.
 * It only fades: it cannot know any more which way the reader went.
 */
function PageSlide({ page, isForward, ...props }: PageSlideProps) {
  const { spacing } = useTheme();
  const entering = useAllowedMotion(isForward ? FadeInRight : FadeInLeft);
  const exiting = useAllowedMotion(FadeOut);

  return (
    <Animated.View entering={entering} exiting={exiting} style={StyleSheet.absoluteFill}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: spacing.lg }}>
        <PageContent page={page} {...props} />
      </ScrollView>
    </Animated.View>
  );
}

/** Over the whole screen, not only over the text of the page. */
function Celebration() {
  const [isVisible, setVisible] = useState(true);

  return <ConfettiOverlay visible={isVisible} onComplete={() => setVisible(false)} />;
}

function usePages() {
  const [{ index, isForward }, setPlace] = useState({ index: 0, isForward: true });

  return {
    index,
    isForward,
    page: PAGES[index] ?? PAGE.welcome,
    goTo: (next: number) => setPlace({ index: next, isForward: next > index }),
  };
}

function useChoices() {
  const { isDark } = useTheme();
  const [choices, setChoices] = useState<Choices>({
    interests: [],
    brand: FIRST_BRAND,
    colorMode: isDark ? MODE.dark : MODE.light,
  });
  const { brand, colorMode } = choices;
  const config = useMemo<NativeUIConfig>(
    () => ({ ...brandTheme(brand.color), colorMode }),
    [brand, colorMode],
  );
  const change = (changes: Partial<Choices>) =>
    setChoices((current) => ({ ...current, ...changes }));

  return { choices, config, change };
}

export function OnboardingProduct({ onBack }: ProductProps) {
  const { index, page, isForward, goTo } = usePages();
  const { choices, config, change } = useChoices();
  const isLast = index === LAST_INDEX;
  const isBlocked = page === PAGE.interests && choices.interests.length < LEAST_INTERESTS;

  return (
    <NativeUIProvider config={config}>
      <ThemedStatusBar />
      <FlowFrame
        onBack={index === 0 ? onBack : () => goTo(index - 1)}
        footer={
          <VStack gap="lg">
            <PaginationDots count={PAGES.length} current={index} />
            <Button
              title={isLast ? 'Start again' : 'Continue'}
              disabled={isBlocked}
              onPress={() => goTo(isLast ? 0 : index + 1)}
              testID="next"
            />
          </VStack>
        }
      >
        <PageSlide
          key={page}
          page={page}
          isForward={isForward}
          choices={choices}
          onChange={change}
        />
        {isLast ? <Celebration /> : null}
      </FlowFrame>
    </NativeUIProvider>
  );
}
