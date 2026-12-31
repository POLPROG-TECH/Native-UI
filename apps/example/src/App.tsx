import { NativeUIProvider, Toast } from '@polprog/native-ui';
import { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GalleryScreen } from './GalleryScreen';
import type { Product } from './products';
import { ThemedStatusBar } from './products/shared/ThemedStatusBar';

export function App() {
  const [product, setProduct] = useState<Product | null>(null);

  return (
    <SafeAreaProvider>
      <NativeUIProvider config={{ colorMode: 'system' }}>
        <ThemedStatusBar />
        {product ? (
          <product.Screen onBack={() => setProduct(null)} />
        ) : (
          <GalleryScreen onOpenProduct={setProduct} />
        )}
        <Toast />
      </NativeUIProvider>
    </SafeAreaProvider>
  );
}
