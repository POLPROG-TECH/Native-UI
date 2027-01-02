import { configureGestures, NativeUIProvider, Toast } from '@polprog/native-ui';
import { gestureHandler } from '@polprog/native-ui/gesture-handler';
import { useCallback, useState } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CurrentScreen } from './CurrentScreen';
import { findExampleGroup } from './examples/exampleGroups';
import { useComponentLink } from './examples/useComponentLink';
import { ThemedStatusBar } from './products/shared/ThemedStatusBar';
import { SCREEN, type Route } from './routes';

configureGestures(gestureHandler);

export function App() {
  const [route, setRoute] = useState<Route>({ screen: SCREEN.gallery });
  const openComponent = useCallback((name: string) => {
    const group = findExampleGroup(name);

    setRoute(group ? { screen: SCREEN.example, group } : { screen: SCREEN.exampleList });
  }, []);

  useComponentLink(openComponent);

  return (
    <GestureHandlerRootView style={styles.fill}>
      <SafeAreaProvider>
        <NativeUIProvider config={{ colorMode: 'system' }}>
          <ThemedStatusBar />
          <CurrentScreen route={route} onGo={setRoute} />
          {/* The examples of Toast bring their own one. */}
          {route.screen === SCREEN.example ? null : <Toast />}
        </NativeUIProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});
