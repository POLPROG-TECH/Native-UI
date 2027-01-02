import { useTheme } from '../theme';
import type { NativeUILabels } from '../theme/labels';
import { MultiSelectSheet } from './multiSelect/MultiSelectSheet';
import type { MultiSelectProps } from './multiSelect/types';
import { SelectField, sheetTestID } from './select/SelectField';
import { useSelectedOptions } from './select/useSelectedOptions';
import { useSheetState } from './select/useSelectState';
import type { SelectOption } from './select/types';

export { MULTI_SELECT_COMMIT } from './multiSelect/types';
export type { MultiSelectCommit, MultiSelectProps } from './multiSelect/types';

const MAX_LABELS_IN_TRIGGER = 2;

function describeSelection(
  count: number,
  options: ReadonlyArray<SelectOption>,
  labels: NativeUILabels,
): string | undefined {
  if (count === 0) {
    return undefined;
  }

  const canList = options.length === count && count <= MAX_LABELS_IN_TRIGGER;

  return canList ? options.map(({ label }) => label).join(', ') : labels.selectedCount(count);
}

/**
 * Field that chooses several options in a bottom sheet, with optional search,
 * loading states and a limit. Changes are reported once, on confirm, unless
 * `commitOn` says otherwise. For one value use `Select`.
 *
 * @example
 * ```tsx
 * const [skills, setSkills] = useState<string[]>([]);
 *
 * <MultiSelect
 *   label="Skills"
 *   options={skillOptions}
 *   value={skills}
 *   onChange={setSkills}
 *   maxSelected={5}
 *   searchable
 * />
 * ```
 */
export function MultiSelect<T extends string = string>(props: MultiSelectProps<T>) {
  const { value, options, selectedOptions } = props;
  const { labels } = useTheme();
  const sheet = useSheetState(props.disabled);
  const selected = useSelectedOptions({
    values: value,
    options,
    described: selectedOptions,
    source: props,
  });
  const valueText = describeSelection(value.length, selected, labels);

  return (
    <SelectField field={props} sheet={sheet} valueText={valueText}>
      <MultiSelectSheet
        key={sheet.openings}
        {...props}
        visible={sheet.isOpen}
        selected={selected}
        onClose={sheet.close}
        testID={sheetTestID(props.testID)}
      />
    </SelectField>
  );
}
