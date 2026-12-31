import { ScreenContainer, Section, VStack } from '@polprog/native-ui';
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
}

export function GalleryScreen({ onOpenProduct }: GalleryScreenProps) {
  return (
    <ScreenContainer edges={['top', 'bottom']} padded={false} testID="gallery">
      <FormScrollView testID="gallery-scroll">
        <VStack gap="lg">
          <Section title="Native UI">
            <ThemeProbe />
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
