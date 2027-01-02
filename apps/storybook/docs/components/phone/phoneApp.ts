import type { CatalogName } from '../../../shared/componentCatalog';

interface PhoneApp {
  /** What every link starts with. `apps/example/app.json` has the same scheme. */
  address: string;
  /** Where the app can be installed from, once it is published. */
  installUrl: string | null;
}

export const PHONE_APP: PhoneApp = {
  address: 'nativeui://',
  installUrl: null,
};

/** Opens the screen of a component in the example app. */
export function phoneLinkOf(name: CatalogName): string {
  return `${PHONE_APP.address}component/${name}`;
}
