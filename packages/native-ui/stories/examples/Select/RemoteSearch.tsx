import { useEffect, useState } from 'react';
import { Select, SELECT_STATUS, type SelectOption, type SelectStatus } from '@polprog/native-ui';

const COUNTRIES = ['Austria', 'Belgium', 'Czechia', 'Denmark', 'Poland', 'Portugal', 'Spain'];
const FAILING_QUERY = 'error';
const ANSWER_DELAY_MS = 400;

/** Stands in for a server: no network, fails for `FAILING_QUERY`. */
function searchCountries(query: string): Promise<SelectOption[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (query === FAILING_QUERY) {
        reject(new Error('Simulated failure'));

        return;
      }

      const names = COUNTRIES.filter((name) => name.toLowerCase().includes(query.toLowerCase()));

      resolve(names.map((name) => ({ value: name, label: name })));
    }, ANSWER_DELAY_MS);
  });
}

function useCountrySearch() {
  const [request, setRequest] = useState({ query: '' });
  const [options, setOptions] = useState<SelectOption[]>([]);
  const [status, setStatus] = useState<SelectStatus>(SELECT_STATUS.loading);

  useEffect(() => {
    let isCurrent = true;

    const receive = (found: SelectOption[], result: SelectStatus) => {
      if (isCurrent) {
        setOptions(found);
        setStatus(result);
      }
    };

    searchCountries(request.query).then(
      (found) => receive(found, SELECT_STATUS.ready),
      () => receive([], SELECT_STATUS.failed),
    );

    /* A slow answer to an older query must not replace a newer one. */
    return () => {
      isCurrent = false;
    };
  }, [request]);

  const search = (query: string) => {
    setStatus(SELECT_STATUS.loading);
    /* A new object, so the effect asks again when a retry repeats the query. */
    setRequest({ query });
  };

  return { options, status, search, retry: () => search(request.query) };
}

export function SelectRemoteSearch() {
  const [country, setCountry] = useState<string | null>('Poland');
  const { options, status, search, retry } = useCountrySearch();

  return (
    <Select
      label="Country"
      hint={`Type "${FAILING_QUERY}" to see a failed search`}
      options={options}
      value={country}
      onChange={setCountry}
      onSearch={search}
      status={status}
      onRetry={retry}
      containerStyle={{ maxWidth: 360 }}
    />
  );
}
