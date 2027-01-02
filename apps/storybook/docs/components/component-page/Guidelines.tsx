import type { CatalogName } from '../../../shared/componentCatalog';
import { useLocalized } from '../../../shared/docsGlobals';
import { COMPONENT_GUIDES } from '../component-guides/componentGuides';
import { InlineCode } from './InlineCode';
import { usePageCopy } from './pageCopy';
import './guidelines.css';

interface GuideListProps {
  className: string;
  title: string;
  items: ReadonlyArray<string>;
}

function GuideList({ className, title, items }: GuideListProps) {
  return (
    <div className={`nui-docs-guide ${className}`}>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <InlineCode text={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Guidelines({ name }: { name: CatalogName }) {
  const copy = usePageCopy();
  const guide = useLocalized(COMPONENT_GUIDES[name]);

  return (
    <section className="nui-docs-guidelines" aria-label={copy.guidelinesLabel}>
      <GuideList className="is-do" title={copy.doTitle} items={guide.do} />
      <GuideList className="is-dont" title={copy.dontTitle} items={guide.dont} />
    </section>
  );
}
