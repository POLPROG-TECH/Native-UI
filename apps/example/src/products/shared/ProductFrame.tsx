import { Banner, Button, HeaderBar, ScreenContainer, useTheme, VStack } from '@polprog/native-ui';
import { Fragment, useState, type ReactNode } from 'react';
import { FormScrollView } from '../../shared/FormScrollView';
import { useAndroidBack } from './useAndroidBack';

export interface ProductFrameProps {
  title: string;
  note: string;
  resetLabel?: string;
  onBack: () => void;
  onReset?: () => void;
  children: ReactNode;
}

export function ProductFrame(props: ProductFrameProps) {
  const { title, note, resetLabel = 'Reset', onBack, onReset, children } = props;
  const theme = useTheme();
  const [run, setRun] = useState(0);

  useAndroidBack(onBack);

  const reset = () => {
    onReset?.();
    setRun((current) => current + 1);
  };

  return (
    <ScreenContainer edges={['top', 'bottom']} padded={false} testID="product">
      <HeaderBar
        title={title}
        onBack={onBack}
        style={{ paddingHorizontal: theme.spacing.lg }}
        backTestID="product-back"
        right={
          <Button
            title={resetLabel}
            variant="ghost"
            size="sm"
            onPress={reset}
            testID="product-reset"
          />
        }
      />
      <FormScrollView contentContainerStyle={{ padding: theme.spacing.lg }}>
        <VStack gap="lg">
          <Banner message={note} variant="info" />
          <Fragment key={run}>{children}</Fragment>
        </VStack>
      </FormScrollView>
    </ScreenContainer>
  );
}
