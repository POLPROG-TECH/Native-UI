import { DocsRenderer } from '@storybook/addon-docs';
import type { ReactRenderer } from '@storybook/react';
import { ScrollableTable } from '../../shared/ScrollableTable';
import { ComponentDocsPage } from './ComponentDocsPage';
import { ExampleCanvas } from './ExampleCanvas';
import { SchemeDocsContainer } from './SchemeDocsContainer';

type DocsRendering = Pick<DocsRenderer<ReactRenderer>, 'render' | 'unmount'>;

const COMPONENTS = { Canvas: ExampleCanvas, table: ScrollableTable };

/**
 * Adds our page and blocks here and not in `parameters.docs`, which every story
 * loads. A guide written in MDX brings its own `page`.
 */
export function createDocsRenderer(): DocsRendering {
  const { render, unmount } = new DocsRenderer<ReactRenderer>();

  return {
    render: (context, docs, element) =>
      render(
        context,
        {
          page: ComponentDocsPage,
          ...docs,
          container: SchemeDocsContainer,
          components: COMPONENTS,
        },
        element,
      ),
    unmount,
  };
}
