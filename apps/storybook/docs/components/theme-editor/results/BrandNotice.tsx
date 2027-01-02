import { inspectBrand, type BrandReport } from '@polprog/native-ui';
import { SCHEME } from '../../../../shared/scheme';
import type { EditorSettings } from '../editorConfig';
import { useEditorCopy, type EditorCopy } from '../editorCopy';
import { brandOptionsOf } from '../themeOutput';

function noticeText({ light, dark }: BrandReport, copy: EditorCopy): string {
  const [usedInLight, usedInDark] = [light.used.toUpperCase(), dark.used.toUpperCase()];

  if (light.isAdjusted && dark.isAdjusted) {
    return usedInLight === usedInDark
      ? copy.adjustedAlike(usedInLight)
      : copy.adjustedBoth(usedInLight, usedInDark);
  }

  if (light.isAdjusted) {
    return copy.adjusted[SCHEME.light](usedInLight);
  }

  return dark.isAdjusted ? copy.adjusted[SCHEME.dark](usedInDark) : copy.exact;
}

export function BrandNotice({ settings }: { settings: EditorSettings }) {
  const copy = useEditorCopy();
  const report = inspectBrand(brandOptionsOf(settings));

  if (!report) {
    return null;
  }

  const isAdjusted = report.light.isAdjusted || report.dark.isAdjusted;

  return (
    <p className="nui-editor-notice" role="status" data-adjusted={isAdjusted}>
      {noticeText(report, copy)}
    </p>
  );
}
