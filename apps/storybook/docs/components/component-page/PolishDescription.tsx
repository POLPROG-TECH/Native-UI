import { useEffect, useState, type ReactNode } from 'react';
import { Markdown } from '@storybook/addon-docs/blocks';
import type { CatalogName } from '../../../shared/componentCatalog';

const TEXTS = import.meta.glob<string>('../../components-pl/*.md', {
  query: '?raw',
  import: 'default',
});

interface PolishDescriptionProps {
  name: CatalogName;
  /** Stands in when there is no translation or it cannot be loaded. */
  fallback: ReactNode;
}

interface Loaded {
  name: CatalogName;
  text: string | null;
}

/** A file of its own for every component, so a page loads only the text it shows. */
function usePolishText(name: CatalogName): Loaded | null {
  const [loaded, setLoaded] = useState<Loaded | null>(null);

  useEffect(() => {
    let isCurrent = true;
    const load = TEXTS[`../../components-pl/${name}.md`] ?? (() => Promise.resolve(null));
    const settle = (text: string | null) => {
      if (isCurrent) {
        setLoaded({ name, text });
      }
    };

    load().then(settle, () => settle(null));

    return () => {
      isCurrent = false;
    };
  }, [name]);

  return loaded?.name === name ? loaded : null;
}

export function PolishDescription({ name, fallback }: PolishDescriptionProps) {
  const loaded = usePolishText(name);

  if (loaded === null) {
    return null;
  }

  return loaded.text === null ? fallback : <Markdown>{loaded.text}</Markdown>;
}
