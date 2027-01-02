import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { Button, Toast, useToast } from '@polprog/native-ui';

const CART_TOAST = 'cart';

/** Bounded area for the demo. In an app, render `<Toast />` once near the root. */
function ToastStage({ children }: { children: ReactNode }) {
  return (
    <View
      style={{
        position: 'relative',
        minHeight: 320,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(127,127,127,0.2)',
        overflow: 'hidden',
      }}
    >
      {children}
      <Toast offset={16} />
    </View>
  );
}

export function ToastUpdateInPlace() {
  const { success } = useToast();
  const [count, setCount] = useState(0);
  const add = () => {
    setCount(count + 1);
    success(`Items in the cart: ${count + 1}`, { id: CART_TOAST });
  };

  return (
    <ToastStage>
      <Button title="Add to cart" onPress={add} />
    </ToastStage>
  );
}
