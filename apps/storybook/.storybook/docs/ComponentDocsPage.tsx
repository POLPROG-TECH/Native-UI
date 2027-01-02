import React from 'react';
import {
  Controls,
  Description,
  Primary,
  Stories,
  Subtitle,
  Title,
  useOf,
} from '@storybook/addon-docs/blocks';
import { COMPONENT_GUIDES } from '../../docs/components/component-guides/componentGuides';
import { Guidelines } from '../../docs/components/component-page/Guidelines';
import { LazyThemeTokens } from '../../docs/components/component-page/LazyThemeTokens';
import { PolishDescription } from '../../docs/components/component-page/PolishDescription';
import { PhoneButton } from '../../docs/components/phone/PhoneButton';
import { isCatalogName, type CatalogName } from '../../shared/componentCatalog';
import { useDocsLanguage, useLocalized } from '../../shared/docsGlobals';
import { DOCS_LANGUAGE } from '../../shared/languages';
import {
  DOCS_PAGE_COPY,
  appsUsing,
  isStatusTag,
  readPublicApi,
  sourceHref,
  splitTitle,
  type TitleParts,
} from './docsMeta';
import { useCopyFeedback } from '../../shared/useCopyFeedback';
import './docsPage.css';

const COPY_RESET_MS = 1600;
const SETUP_PAGE = './?path=/docs/getting-started--docs';

function ImportSnippet({ names }: { names: ReadonlyArray<string> }) {
  const { status, copy } = useCopyFeedback(COPY_RESET_MS);
  const text = useLocalized(DOCS_PAGE_COPY);
  const snippet = `import { ${names.join(', ')} } from '@polprog/native-ui';`;
  const label = { idle: text.copy, copied: text.copied, failed: text.copyFailed }[status];

  return (
    <div className="nui-docs-import">
      <code>{snippet}</code>
      <button type="button" onClick={() => void copy(snippet)} aria-live="polite">
        {label}
      </button>
    </div>
  );
}

function ExamplesNote() {
  const { examplesNote, setupLink } = useLocalized(DOCS_PAGE_COPY);
  const [before, after] = examplesNote;

  return (
    <p className="nui-docs-note">
      {before}
      <a href={SETUP_PAGE}>{setupLink}</a>
      {after}
    </p>
  );
}

function UsedBy({ name }: { name: string }) {
  const apps = appsUsing(name);
  const { usedBy } = useLocalized(DOCS_PAGE_COPY);

  if (apps.length === 0) {
    return null;
  }

  return (
    <span className="nui-docs-usage">
      {usedBy}{' '}
      {apps.map((app, index) => (
        <React.Fragment key={app.name}>
          {index > 0 ? ' · ' : null}
          <a href={app.url} target="_blank" rel="noopener noreferrer">
            {app.name}
          </a>
        </React.Fragment>
      ))}
    </span>
  );
}

function Badges({ tags, name }: { tags: ReadonlyArray<string>; name: string }) {
  const text = useLocalized(DOCS_PAGE_COPY);

  return (
    <div className="nui-docs-badges">
      {tags.filter(isStatusTag).map((tag) => (
        <span key={tag} className={`nui-docs-badge is-${tag}`}>
          {text.statusTags[tag]}
        </span>
      ))}
      <span className="nui-docs-badge is-a11y">{text.axeChecked}</span>
      <UsedBy name={name} />
    </div>
  );
}

/** The short text of the catalog, in the language of the page. A convention without one keeps its own. */
function Lead({ name }: { name: CatalogName }) {
  return <p className="nui-docs-lead">{useLocalized(COMPONENT_GUIDES[name]).summary}</p>;
}

function LocalizedDescription({ name }: { name: CatalogName }) {
  const isPolish = useDocsLanguage() === DOCS_LANGUAGE.pl;

  return isPolish ? <PolishDescription name={name} fallback={<Description />} /> : <Description />;
}

interface PageHeaderProps {
  title: TitleParts;
  tags: ReadonlyArray<string>;
  publicApi: unknown;
}

function PageHeader({ title: { section, group, name }, tags, publicApi }: PageHeaderProps) {
  const text = useLocalized(DOCS_PAGE_COPY);
  const api = readPublicApi(publicApi, name);
  const source = sourceHref(section, api.sourceFile ?? name);

  return (
    <header className="nui-docs-header">
      <span className="nui-docs-eyebrow">{group}</span>
      <Title />
      <Badges tags={tags} name={name} />
      {isCatalogName(name) ? <Lead name={name} /> : <Subtitle />}
      {source ? (
        <div className="nui-docs-actions">
          <ImportSnippet names={api.imports} />
          <a className="nui-docs-source" href={source} target="_blank" rel="noopener noreferrer">
            {text.viewSource}
          </a>
          {isCatalogName(name) ? <PhoneButton name={name} className="nui-docs-source" /> : null}
        </div>
      ) : null}
      <ExamplesNote />
    </header>
  );
}

function ComponentTexts({ name }: { name: CatalogName }) {
  return (
    <>
      <Guidelines name={name} />
      <LocalizedDescription name={name} />
      <LazyThemeTokens name={name} />
    </>
  );
}

export function ComponentDocsPage() {
  const { preparedMeta } = useOf('meta', ['meta']);
  const publicApi: unknown = preparedMeta.parameters.publicApi;
  const title = splitTitle(preparedMeta.title);
  const name = isCatalogName(title.name) ? title.name : null;

  return (
    <div className="nui-docs">
      <PageHeader title={title} tags={preparedMeta.tags} publicApi={publicApi} />
      <Primary />
      <div className="nui-props-scroll">
        <Controls />
      </div>
      {name === null ? <Description /> : <ComponentTexts name={name} />}
      <Stories includePrimary={false} />
    </div>
  );
}
