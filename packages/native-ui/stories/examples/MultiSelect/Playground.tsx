import { useState } from 'react';
import { MultiSelect, type MultiSelectProps } from '@polprog/native-ui';

const SKILLS = [
  { value: 'react', label: 'React Native' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'swift', label: 'Swift' },
  { value: 'kotlin', label: 'Kotlin' },
  { value: 'design', label: 'Interface design' },
  { value: 'testing', label: 'Testing' },
];

export function MultiSelectPlayground({ onChange, ...props }: Partial<MultiSelectProps>) {
  const [skills, setSkills] = useState<string[]>(['react']);

  const change = (next: string[]) => {
    setSkills(next);
    onChange?.(next);
  };

  return (
    <MultiSelect
      label="Skills"
      hint="Shown on your profile"
      options={SKILLS}
      searchable
      containerStyle={{ maxWidth: 360 }}
      {...props}
      value={skills}
      onChange={change}
    />
  );
}
