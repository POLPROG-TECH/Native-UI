import { useState } from 'react';
import { Select, type SelectOption } from '@polprog/native-ui';

const DELIVERY_OPTIONS: SelectOption[] = [
  { value: 'courier', label: 'Courier' },
  { value: 'locker', label: 'Parcel locker' },
  { value: 'pickup', label: 'Store pickup (closed today)', disabled: true },
];

export function SelectDisabledOption() {
  const [delivery, setDelivery] = useState('courier');

  return (
    <Select
      label="Delivery"
      options={DELIVERY_OPTIONS}
      value={delivery}
      onChange={setDelivery}
      containerStyle={{ maxWidth: 360 }}
    />
  );
}
