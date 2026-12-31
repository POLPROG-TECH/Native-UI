import { useEffect, useId, useRef } from 'react';
import { dismissRefusedCopy, useRefusedCopy, watchClipboard } from '../../shared/clipboardRecovery';
import { useLocalized } from '../../shared/docsGlobals';
import { DOCS_PAGE_COPY } from './docsMeta';
import './docsPage.css';

function RecoveryDialog({ code }: { code: string }) {
  const text = useLocalized(DOCS_PAGE_COPY);
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const titleId = useId();
  const hintId = useId();

  useEffect(() => {
    dialog.current?.showModal();
    field.current?.focus();
    field.current?.select();
  }, [code]);

  return (
    <dialog
      ref={dialog}
      className="nui-copy-recovery"
      aria-labelledby={titleId}
      aria-describedby={hintId}
      onClose={dismissRefusedCopy}
    >
      <h2 id={titleId}>{text.recoveryTitle}</h2>
      <p id={hintId}>{text.recoveryHint}</p>
      <textarea ref={field} readOnly value={code} aria-label={text.recoveryField} />
      <button type="button" onClick={() => dialog.current?.close()}>
        {text.recoveryClose}
      </button>
    </dialog>
  );
}

export function CopyRecovery() {
  const code = useRefusedCopy();

  useEffect(() => watchClipboard(navigator.clipboard), []);

  return code === null ? null : <RecoveryDialog code={code} />;
}
