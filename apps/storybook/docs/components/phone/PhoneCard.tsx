import type { ReactNode } from 'react';
import type { CatalogName } from '../../../shared/componentCatalog';
import { phoneLinkOf } from './phoneApp';
import { usePhoneCopy } from './phoneCopy';
import { QrCode } from './QrCode';
import './phone.css';

interface PhoneCardProps {
  name: CatalogName;
  /** Stands below the link. */
  children?: ReactNode;
}

export function PhoneCard({ name, children }: PhoneCardProps) {
  const copy = usePhoneCopy();
  const link = phoneLinkOf(name);

  return (
    <div className="nui-phone-card">
      <QrCode text={link} label={copy.codeLabel(link)} />
      <div>
        <p>{copy.lead}</p>
        <p>
          <a href={link}>{copy.link}</a>
        </p>
        {children}
      </div>
    </div>
  );
}
