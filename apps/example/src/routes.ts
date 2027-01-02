import type { ExampleGroup } from './examples/exampleGroups';
import type { Product } from './products';

export const SCREEN = {
  gallery: 'gallery',
  product: 'product',
  exampleList: 'exampleList',
  example: 'example',
} as const;

export type Route =
  | { screen: typeof SCREEN.gallery }
  | { screen: typeof SCREEN.product; product: Product }
  | { screen: typeof SCREEN.exampleList }
  | { screen: typeof SCREEN.example; group: ExampleGroup };
