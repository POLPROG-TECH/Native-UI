import { useState } from 'react';
import { Chip, ChipGroup, SystemIcon } from '@polprog/native-ui';

export function ChipWithSystemIcons() {
  const [done, setDone] = useState(true);
  const [filters, setFilters] = useState(false);
  const [search, setSearch] = useState(true);

  return (
    <ChipGroup>
      <Chip
        label="Done"
        selected={done}
        icon={({ color, size }) => <SystemIcon name="check" color={color} size={size} />}
        onPress={() => setDone((current) => !current)}
      />
      <Chip
        label="Add filter"
        icon={({ color, size }) => <SystemIcon name="plus" color={color} size={size} />}
        selected={filters}
        onPress={() => setFilters((current) => !current)}
      />
      <Chip
        label="Search"
        variant="soft"
        selected={search}
        icon={({ color, size }) => <SystemIcon name="search" color={color} size={size} />}
        onPress={() => setSearch((current) => !current)}
      />
    </ChipGroup>
  );
}
