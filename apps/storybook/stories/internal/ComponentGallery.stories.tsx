import { expect, waitFor, within } from 'storybook/test';
import preview from '../../.storybook/preview';
import { ComponentGallery } from '../../docs/components/gallery/ComponentGallery';
import { CATALOG_NAMES } from '../../shared/componentCatalog';

const meta = preview.meta({
  title: 'Internal/Component gallery',
  component: ComponentGallery,
  tags: ['!dev', '!autodocs'],
  parameters: {
    layout: 'padded',
    chromatic: { disableSnapshot: true },
  },
});

function cardOf(canvasElement: HTMLElement, name: string): HTMLElement {
  const card = within(canvasElement).getByRole('link', { name }).closest('li');

  if (card === null) {
    throw new Error(`The link of ${name} is not in a card`);
  }

  return card;
}

const miniatureOf = (card: HTMLElement) => card.querySelector('[inert]');

export const LinksToEveryComponent = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const cards = canvasElement.querySelectorAll('li');

    await expect(cards).toHaveLength(CATALOG_NAMES.length);
    await expect(canvas.getByRole('link', { name: 'Button' })).toHaveAttribute(
      'href',
      './?path=/docs/components-button--docs',
    );
  },
});

export const MountsOnlyWhatIsNear = meta.story({
  play: async ({ canvasElement }) => {
    const first = cardOf(canvasElement, 'Button');
    const last = cardOf(canvasElement, 'PressableScale');

    await waitFor(() => expect(miniatureOf(first)).not.toBeEmptyDOMElement());
    await expect(miniatureOf(last)).toBeEmptyDOMElement();

    last.scrollIntoView();
    await waitFor(() => expect(miniatureOf(last)).not.toBeEmptyDOMElement());
  },
});

export const MovesOnlyWhileFocused = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const stepper = cardOf(canvasElement, 'Stepper');
    const link = canvas.getByRole('link', { name: 'Stepper' });

    stepper.scrollIntoView();
    await waitFor(() => expect(miniatureOf(stepper)).toHaveTextContent('2'));

    link.focus();
    await waitFor(() => expect(miniatureOf(stepper)).toHaveTextContent('3'));

    link.blur();
    await waitFor(() => expect(miniatureOf(stepper)).toHaveTextContent('2'));
  },
});
