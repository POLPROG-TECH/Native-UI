import { useEffect, useState } from 'react';
import { Select, SELECT_STATUS, type SelectOption } from '@polprog/native-ui';

const PAGE_SIZE = 20;
const LAST_PAGE = 5;
const ANSWER_DELAY_MS = 400;

/** Stands in for the first pages of a server. */
function invoicesUpTo(page: number): SelectOption[] {
  return Array.from({ length: page * PAGE_SIZE }, (_unused, index) => ({
    value: `invoice-${index + 1}`,
    label: `Invoice ${index + 1}`,
  }));
}

export function SelectLoadMore() {
  const [invoice, setInvoice] = useState<string | null>(null);
  const [loadedPage, setLoadedPage] = useState(1);
  const [wantedPage, setWantedPage] = useState(1);
  const isLoading = wantedPage > loadedPage;

  useEffect(() => {
    if (!isLoading) {
      return undefined;
    }

    const timer = setTimeout(() => setLoadedPage(wantedPage), ANSWER_DELAY_MS);

    return () => clearTimeout(timer);
  }, [isLoading, wantedPage]);

  return (
    <Select
      label="Invoice"
      hint="Scroll to the end of the list to load the next 20"
      options={invoicesUpTo(loadedPage)}
      value={invoice}
      onChange={setInvoice}
      status={isLoading ? SELECT_STATUS.loading : SELECT_STATUS.ready}
      onEndReached={() => setWantedPage(Math.min(loadedPage + 1, LAST_PAGE))}
      containerStyle={{ maxWidth: 360 }}
    />
  );
}
