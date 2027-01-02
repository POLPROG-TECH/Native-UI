import {
  Checkbox,
  Chip,
  ChipGroup,
  DatePickerInput,
  DateRangePickerInput,
  MultiSelect,
  Radio,
  SegmentedControl,
  Select,
  Slider,
  Stepper,
  Switch,
  VStack,
} from '@polprog/native-ui';
import { useDemoToggle, useDemoValue } from '../demoClock';
import { useThumbnailCopy } from './thumbnailCopy';
import { ignore, type ThumbnailsOf } from './types';

const NO_MARGIN = { marginBottom: 0 };
const ORDER = [0, 1, 2] as const;
const STAY = { start: '2026-07-12', end: '2026-07-19' };
const PERCENT = 100;

const asOptions = (labels: ReadonlyArray<string>) =>
  labels.map((label, index) => ({ label, value: String(index) }));

function SelectThumbnail() {
  const copy = useThumbnailCopy();
  const index = useDemoValue(ORDER);

  return (
    <Select
      label={copy.category}
      options={asOptions(copy.filters)}
      value={String(index)}
      onChange={ignore}
      containerStyle={NO_MARGIN}
    />
  );
}

const ONE_THEN_TWO = [['0'], ['0', '1']] as const;

function MultiSelectThumbnail() {
  const copy = useThumbnailCopy();
  const values = useDemoValue<ReadonlyArray<string>>(ONE_THEN_TWO);

  return (
    <MultiSelect
      label={copy.category}
      options={asOptions(copy.people)}
      value={values}
      onChange={ignore}
      containerStyle={NO_MARGIN}
    />
  );
}

function DatePickerThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <DatePickerInput
      label={copy.range[0]}
      value={STAY.start}
      onChange={ignore}
      containerStyle={NO_MARGIN}
    />
  );
}

function DateRangeThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <DateRangePickerInput
      startLabel={copy.range[0]}
      endLabel={copy.range[1]}
      value={STAY}
      onChange={ignore}
      containerStyle={NO_MARGIN}
    />
  );
}

function CheckboxThumbnail() {
  const copy = useThumbnailCopy();
  const isChecked = useDemoToggle(true);

  return (
    <VStack>
      <Checkbox label={copy.newsletter} checked={isChecked} onChange={ignore} />
      <Checkbox label={copy.notifications} checked={!isChecked} onChange={ignore} />
    </VStack>
  );
}

function RadioThumbnail() {
  const copy = useThumbnailCopy();
  const isMonthly = useDemoToggle(true);

  return (
    <VStack>
      <Radio label={copy.monthly} selected={isMonthly} onPress={ignore} />
      <Radio label={copy.yearly} selected={!isMonthly} onPress={ignore} />
    </VStack>
  );
}

function SwitchThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <Switch
      label={copy.notifications}
      subtitle={copy.notificationsNote}
      value={useDemoToggle(true)}
      onValueChange={ignore}
    />
  );
}

function SegmentedControlThumbnail() {
  const copy = useThumbnailCopy();
  const index = useDemoValue(ORDER);

  return (
    <SegmentedControl
      accessibilityLabel={copy.choose}
      options={asOptions(copy.views)}
      value={String(index)}
      onChange={ignore}
    />
  );
}

function ChipThumbnail() {
  const copy = useThumbnailCopy();
  const selected = useDemoValue(ORDER);

  return (
    <ChipGroup>
      {copy.filters.map((label, index) => (
        <Chip key={label} label={label} selected={index === selected} onPress={ignore} />
      ))}
    </ChipGroup>
  );
}

const VOLUMES = [40, 75, 20] as const;

function SliderThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <Slider
      accessibilityLabel={copy.volume}
      value={useDemoValue<number>(VOLUMES)}
      maximumValue={PERCENT}
      onValueChange={ignore}
    />
  );
}

const GUESTS = [2, 3, 4] as const;

function StepperThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <Stepper accessibilityLabel={copy.guests} value={useDemoValue(GUESTS)} onChange={ignore} />
  );
}

export const SELECTION_THUMBNAILS: ThumbnailsOf<'selection'> = {
  Select: SelectThumbnail,
  MultiSelect: MultiSelectThumbnail,
  DatePickerInput: DatePickerThumbnail,
  DateRangePickerInput: DateRangeThumbnail,
  Checkbox: CheckboxThumbnail,
  Radio: RadioThumbnail,
  Switch: SwitchThumbnail,
  SegmentedControl: SegmentedControlThumbnail,
  Chip: ChipThumbnail,
  Slider: SliderThumbnail,
  Stepper: StepperThumbnail,
};
