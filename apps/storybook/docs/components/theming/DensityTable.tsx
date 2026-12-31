import {
  resolveTypography,
  systemFontFamilies,
  type TypographyDensity,
  type TypographyVariant,
} from '@polprog/native-ui';
import { ScrollableTable } from '../../../shared/ScrollableTable';
import { useLocalized, type DocsLanguage } from '../../../shared/docsGlobals';

const VARIANTS: ReadonlyArray<TypographyVariant> = ['h1', 'h2', 'h3', 'body', 'label', 'caption'];
const DENSITIES: ReadonlyArray<TypographyDensity> = ['compact', 'regular'];

const VARIANT_HEADING: Record<DocsLanguage, string> = { en: 'Variant', pl: 'Wariant' };

export function DensityTable() {
  const heading = useLocalized(VARIANT_HEADING);
  const scales = DENSITIES.map((density) => resolveTypography(density, systemFontFamilies));

  return (
    <ScrollableTable>
      <thead>
        <tr>
          <th>{heading}</th>
          {DENSITIES.map((density) => (
            <th key={density}>
              <code>{density}</code>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {VARIANTS.map((variant) => (
          <tr key={variant}>
            <td>
              <code>{variant}</code>
            </td>
            {scales.map((scale, index) => (
              <td key={DENSITIES[index]}>
                {scale[variant].fontSize}/{scale[variant].lineHeight}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </ScrollableTable>
  );
}
