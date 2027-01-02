import { ListItem, ListSection } from '@polprog/native-ui';
import { PerformanceScreen } from '../performance/PerformanceScreen';
import { PRODUCTS, type Product } from '../products';

const PERFORMANCE: Product = {
  id: 'performance',
  title: 'Performance',
  summary: 'What scripts/measure-motion.mjs measures on Android',
  Screen: PerformanceScreen,
};

export function ProductsSection({ onOpen }: { onOpen: (product: Product) => void }) {
  return (
    <ListSection title="Product examples" grouped>
      {[...PRODUCTS, PERFORMANCE].map((product) => (
        <ListItem
          key={product.id}
          title={product.title}
          subtitle={product.summary}
          onPress={() => onOpen(product)}
          testID={`product-${product.id}`}
        />
      ))}
    </ListSection>
  );
}
