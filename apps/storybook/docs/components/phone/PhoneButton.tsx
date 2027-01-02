import { lazy, Suspense, useId, useRef, useState } from 'react';
import type { CatalogName } from '../../../shared/componentCatalog';
import { InstallNote } from './InstallNote';
import { usePhoneCopy } from './phoneCopy';
import './phone.css';

/** The encoder of the code is loaded only for those who ask for it. */
const PhoneCard = lazy(async () => {
  const { PhoneCard: Loaded } = await import('./PhoneCard');

  return { default: Loaded };
});

export function PhoneButton({ name, className }: { name: CatalogName; className?: string }) {
  const copy = usePhoneCopy();
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [isOpen, setOpen] = useState(false);

  const open = () => {
    setOpen(true);
    dialog.current?.showModal();
  };

  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" onClick={open}>
        {copy.open}
      </button>
      <dialog
        ref={dialog}
        className="nui-phone-dialog"
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
      >
        <h2 id={titleId}>{copy.title(name)}</h2>
        <Suspense fallback={<div className="nui-phone-card" />}>
          {isOpen ? (
            <PhoneCard name={name}>
              <InstallNote />
            </PhoneCard>
          ) : null}
        </Suspense>
        <form method="dialog">
          <button type="submit">{copy.close}</button>
        </form>
      </dialog>
    </>
  );
}
