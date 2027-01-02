import { useState } from 'react';
import { docsIdOf, type CatalogGroup, type CatalogName } from '../../../shared/componentCatalog';
import { useLocalized } from '../../../shared/docsGlobals';
import { COMPONENT_GUIDES } from '../component-guides/componentGuides';
import { STORYBOOK_URLS } from '../search/searchConfig';
import { CardActivityContext } from './demoClock';
import { THUMBNAILS } from './thumbnails/thumbnails';
import { useNearViewport } from './useNearViewport';

interface GalleryCardProps {
  group: CatalogGroup;
  name: CatalogName;
}

/** The whole card is one link. The miniature is a picture, so nothing in it takes focus. */
export function GalleryCard({ group, name }: GalleryCardProps) {
  const [isActive, setActive] = useState(false);
  const { ref, isNear } = useNearViewport<HTMLDivElement>();
  const { summary } = useLocalized(COMPONENT_GUIDES[name]);
  const Thumbnail = THUMBNAILS[name];
  const activate = () => setActive(true);
  const rest = () => setActive(false);

  return (
    <li
      className="nui-gallery-card"
      onPointerEnter={activate}
      onPointerLeave={rest}
      onFocus={activate}
      onBlur={rest}
    >
      <div ref={ref} className="nui-gallery-stage sb-unstyled" aria-hidden inert>
        {isNear ? (
          <CardActivityContext value={isActive}>
            <Thumbnail />
          </CardActivityContext>
        ) : null}
      </div>
      <h3>
        <a href={STORYBOOK_URLS.docsPage(docsIdOf(group, name))}>{name}</a>
      </h3>
      <p>{summary}</p>
    </li>
  );
}
