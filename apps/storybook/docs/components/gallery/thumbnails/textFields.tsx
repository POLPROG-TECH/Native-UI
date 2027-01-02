import {
  Field,
  FieldError,
  FieldHint,
  FieldLabel,
  Input,
  NumberInput,
  PinInput,
  SearchBar,
  Stepper,
  Text,
  TextArea,
  VStack,
} from '@polprog/native-ui';
import { useDemoStep, useDemoToggle, useDemoValue } from '../demoClock';
import { useThumbnailCopy } from './thumbnailCopy';
import { ignore, type ThumbnailsOf } from './types';

const NO_MARGIN = { marginBottom: 0 };

function InputThumbnail() {
  const copy = useThumbnailCopy();
  const isWrong = useDemoToggle();

  return (
    <Input
      label={copy.email}
      value={isWrong ? copy.emailTypo : copy.emailValue}
      hint={copy.emailHint}
      error={isWrong ? copy.emailError : undefined}
      onChangeText={ignore}
      containerStyle={NO_MARGIN}
    />
  );
}

const NOTE_LINES = 3;

function TextAreaThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <TextArea
      label={copy.noteLabel}
      value={copy.note}
      lines={NOTE_LINES}
      onChangeText={ignore}
      containerStyle={NO_MARGIN}
    />
  );
}

function NumberInputThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <NumberInput
      label={copy.amount}
      value={copy.amountValue}
      minFractionDigits={2}
      onChange={ignore}
      containerStyle={NO_MARGIN}
    />
  );
}

const CODE = '4207';

function PinInputThumbnail() {
  const copy = useThumbnailCopy();
  const step = useDemoStep();
  const typed = step === 0 ? 2 : step % (CODE.length + 1);

  return (
    <PinInput
      accessibilityLabel={copy.code}
      length={CODE.length}
      value={CODE.slice(0, typed)}
      onChangeText={ignore}
    />
  );
}

function SearchBarThumbnail() {
  const copy = useThumbnailCopy();
  const query = useDemoValue(['', copy.people[0] ?? '']);

  return <SearchBar value={query} placeholder={copy.search} onChangeText={ignore} />;
}

const GUESTS = [2, 3, 4] as const;

function FieldThumbnail() {
  const copy = useThumbnailCopy();
  const guests = useDemoValue(GUESTS);

  return (
    <Field label={copy.guests} hint={copy.onlyParts} style={NO_MARGIN}>
      {(controlProps) => <Stepper {...controlProps} value={guests} onChange={ignore} />}
    </Field>
  );
}

function FieldLabelThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <VStack>
      <FieldLabel label={copy.email} required />
      <Text color="textTertiary">{copy.emailValue}</Text>
    </VStack>
  );
}

function FieldHintThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <VStack>
      <Text>{copy.emailValue}</Text>
      <FieldHint hint={copy.emailHint} />
    </VStack>
  );
}

function FieldErrorThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <VStack>
      <Text>{copy.emailTypo}</Text>
      <FieldError error={copy.emailError} />
    </VStack>
  );
}

export const TEXT_FIELDS_THUMBNAILS: ThumbnailsOf<'textFields'> = {
  Input: InputThumbnail,
  TextArea: TextAreaThumbnail,
  NumberInput: NumberInputThumbnail,
  PinInput: PinInputThumbnail,
  SearchBar: SearchBarThumbnail,
  Field: FieldThumbnail,
  FieldLabel: FieldLabelThumbnail,
  FieldHint: FieldHintThumbnail,
  FieldError: FieldErrorThumbnail,
};
