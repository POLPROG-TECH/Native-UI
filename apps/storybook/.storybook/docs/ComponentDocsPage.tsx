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
import { useLocalized } from '../../shared/docsGlobals';
import {
  DOCS_PAGE_COPY,
  appsUsing,
  isStatusTag,
  readGuidelines,
  readPublicApi,
  sourceHref,
  splitTitle,
  type Guidelines,
} from './docsMeta';
import { useCopyFeedback } from '../../shared/useCopyFeedback';
import './docsPage.css';

const COPY_RESET_MS = 1600;
const SETUP_PAGE = './?path=/docs/getting-started--docs';

/** Every second part of the split text stood between backticks. */
function InlineCode({ text }: { text: string }) {
  return text.split('`').map((part, index) => {
    const Tag = index % 2 === 1 ? 'code' : 'span';

    return <Tag key={index}>{part}</Tag>;
  });
}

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

function Badges({ tags, name }: { tags: ReadonlyArray<string>; name: string }) {
  const apps = appsUsing(name);
  const text = useLocalized(DOCS_PAGE_COPY);

  return (
    <div className="nui-docs-badges">
      {tags.filter(isStatusTag).map((tag) => (
        <span key={tag} className={`nui-docs-badge is-${tag}`}>
          {text.statusTags[tag]}
        </span>
      ))}
      <span className="nui-docs-badge is-a11y">{text.axeChecked}</span>
      {apps.length > 0 ? (
        <span className="nui-docs-usage">
          {text.usedBy}{' '}
          {apps.map((app, index) => (
            <React.Fragment key={app.name}>
              {index > 0 ? ' · ' : null}
              <a href={app.url} target="_blank" rel="noopener noreferrer">
                {app.name}
              </a>
            </React.Fragment>
          ))}
        </span>
      ) : null}
    </div>
  );
}

function GuidelineList({ guidelines }: { guidelines: Guidelines }) {
  const text = useLocalized(DOCS_PAGE_COPY);

  return (
    <section className="nui-docs-guidelines" aria-label={text.guidelinesLabel}>
      <div className="nui-docs-guide is-do">
        <h3>{text.doTitle}</h3>
        <ul>
          {guidelines.do.map((item) => (
            <li key={item}>
              <InlineCode text={item} />
            </li>
          ))}
        </ul>
      </div>
      <div className="nui-docs-guide is-dont">
        <h3>{text.dontTitle}</h3>
        <ul>
          {guidelines.dont.map((item) => (
            <li key={item}>
              <InlineCode text={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ComponentDocsPage() {
  const { preparedMeta } = useOf('meta', ['meta']);
  const { group, name } = splitTitle(preparedMeta.title);
  const guidelines = readGuidelines(preparedMeta.parameters.guidelines);
  const api = readPublicApi(preparedMeta.parameters.publicApi, name);
  const source = sourceHref(group, api.sourceFile ?? name);
  const text = useLocalized(DOCS_PAGE_COPY);

  return (
    <div className="nui-docs">
      <header className="nui-docs-header">
        <span className="nui-docs-eyebrow">{group}</span>
        <Title />
        <Badges tags={preparedMeta.tags} name={name} />
        <Subtitle />
        {source ? (
          <div className="nui-docs-actions">
            <ImportSnippet names={api.imports} />
            <a className="nui-docs-source" href={source} target="_blank" rel="noopener noreferrer">
              {text.viewSource}
            </a>
          </div>
        ) : null}
        <ExamplesNote />
      </header>
      <Primary />
      <div className="nui-props-scroll">
        <Controls />
      </div>
      {guidelines ? <GuidelineList guidelines={guidelines} /> : null}
      <Description />
      <Stories includePrimary={false} />
    </div>
  );
}
