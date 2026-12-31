import type { ComponentType } from 'react';
import { ExpensesProduct } from './expenses/ExpensesProduct';
import { ProfileProduct } from './profile/ProfileProduct';
import { SettingsProduct } from './settings/SettingsProduct';
import type { ProductProps } from './shared/productProps';
import { VerificationProduct } from './verification/VerificationProduct';

export interface Product {
  id: string;
  title: string;
  summary: string;
  Screen: ComponentType<ProductProps>;
}

export const PRODUCTS: Product[] = [
  {
    id: 'expenses',
    title: 'Expenses',
    summary: 'Exact amounts, validation, a failed save',
    Screen: ExpensesProduct,
  },
  {
    id: 'profile',
    title: 'Profile',
    summary: 'Loading, checks while typing, search on a server',
    Screen: ProfileProduct,
  },
  {
    id: 'settings',
    title: 'Settings',
    summary: 'Theme and language at once, a dialog over a sheet',
    Screen: SettingsProduct,
  },
  {
    id: 'verification',
    title: 'Verification',
    summary: 'One-time code, a new code after a pause',
    Screen: VerificationProduct,
  },
];
