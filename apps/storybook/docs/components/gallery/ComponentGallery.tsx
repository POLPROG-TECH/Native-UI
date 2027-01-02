import { CATALOG, CATALOG_GROUPS, type CatalogGroup } from '../../../shared/componentCatalog';
import { GalleryCard } from './GalleryCard';
import { useGalleryCopy } from './galleryCopy';
import { GalleryTheme } from './GalleryTheme';
import { ThemeChoice } from './ThemeChoice';
import './gallery.css';

const anchorOf = (group: CatalogGroup) => `gallery-${group}`;

function GroupLinks() {
  const { jumpTo, groups } = useGalleryCopy();

  return (
    <nav className="nui-gallery-groups" aria-label={jumpTo}>
      {CATALOG_GROUPS.map((group) => (
        <a key={group} href={`#${anchorOf(group)}`}>
          {groups[group].title}
          <span>{CATALOG[group].length}</span>
        </a>
      ))}
    </nav>
  );
}

function GallerySection({ group }: { group: CatalogGroup }) {
  const { title, lead } = useGalleryCopy().groups[group];
  const headingId = anchorOf(group);

  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId}>{title}</h2>
      <p className="nui-gallery-lead">{lead}</p>
      <ul className="nui-gallery-grid">
        {CATALOG[group].map((name) => (
          <GalleryCard key={name} group={group} name={name} />
        ))}
      </ul>
    </section>
  );
}

export function ComponentGallery() {
  return (
    <div className="nui-gallery">
      <div className="nui-gallery-bar">
        <GroupLinks />
        <ThemeChoice />
      </div>
      <GalleryTheme>
        {CATALOG_GROUPS.map((group) => (
          <GallerySection key={group} group={group} />
        ))}
      </GalleryTheme>
    </div>
  );
}
