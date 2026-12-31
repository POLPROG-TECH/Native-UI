import { ListItem, ListSection } from '@polprog/native-ui';
import { PRODUCTS, type Product } from '../products';

export function ProductsSection({ onOpen }: { onOpen: (product: Product) => void }) {
  return (
    <ListSection title="Product examples" grouped>
      {PRODUCTS.map((product) => (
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
