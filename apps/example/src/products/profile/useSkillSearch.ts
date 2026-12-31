import { SELECT_STATUS, type SelectOption, type SelectStatus } from '@polprog/native-ui';
import { useEffect, useState } from 'react';
import { searchSkills } from './profileService';

export function useSkillSearch() {
  const [request, setRequest] = useState({ query: '' });
  const [options, setOptions] = useState<SelectOption[]>([]);
  const [status, setStatus] = useState<SelectStatus>(SELECT_STATUS.loading);

  useEffect(() => {
    let isCurrent = true;

    void searchSkills(request.query).then((found) => {
      if (isCurrent) {
        setOptions(found);
        setStatus(SELECT_STATUS.ready);
      }
    });

    return () => {
      isCurrent = false;
    };
  }, [request]);

  const search = (query: string) => {
    setStatus(SELECT_STATUS.loading);
    /* A new object, so the effect asks again even for the same query. */
    setRequest({ query });
  };

  return { options, status, search };
}
