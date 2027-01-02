import { PHONE_APP } from './phoneApp';
import { usePhoneCopy } from './phoneCopy';

const PHONE_GUIDE = './?path=/docs/phone--docs';

export function InstallNote() {
  const copy = usePhoneCopy();
  const { installUrl } = PHONE_APP;

  return (
    <p className="nui-phone-note">
      {copy.installed}{' '}
      <a href={installUrl ?? PHONE_GUIDE}>{installUrl ? copy.install : copy.howTo}</a>
    </p>
  );
}
