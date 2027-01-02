import { ListItem, ScreenContainer, Section, VStack } from '@polprog/native-ui';
import type { Product } from './products';
import { FormScrollView } from './shared/FormScrollView';
import { ActionsSection } from './sections/ActionsSection';
import { FeedbackSection } from './sections/FeedbackSection';
import { InputsSection } from './sections/InputsSection';
import { NavigationSection } from './sections/NavigationSection';
import { ProductsSection } from './sections/ProductsSection';
import { ThemeProbe } from './sections/ThemeProbe';

export interface GalleryScreenProps {
  onOpenProduct: (product: Product) => void;
  onOpenExamples: () => void;
}

export function GalleryScreen({ onOpenProduct, onOpenExamples }: GalleryScreenProps) {
  return (
    <ScreenContainer edges={['top', 'bottom']} padded={false} testID="gallery">
      <FormScrollView testID="gallery-scroll">
        <VStack gap="lg">
          <Section title="Native UI">
            <ThemeProbe />
            <ListItem
              title="All components"
              subtitle="Every example from Storybook"
              onPress={onOpenExamples}
              testID="open-examples"
            />
          </Section>
          <FeedbackSection />
          <NavigationSection />
          <InputsSection />
          <ActionsSection />
          <ProductsSection onOpen={onOpenProduct} />
        </VStack>
      </FormScrollView>
    </ScreenContainer>
  );
}
