import { answer, wait } from '../shared/simulatedService';
import { SKILLS, TAKEN_HANDLES, type Profile } from './profile';

/* A short query answers later than a longer one, so the screen has to drop a late answer. */
const SHORT_QUERY_DELAY_MS = 1200;
const LONG_QUERY_DELAY_MS = 300;
const SHORT_QUERY_LENGTH = 1;

export async function searchSkills(query: string) {
  await wait(query.length <= SHORT_QUERY_LENGTH ? SHORT_QUERY_DELAY_MS : LONG_QUERY_DELAY_MS);

  return SKILLS.filter(({ label }) => label.toLowerCase().includes(query.trim().toLowerCase()));
}

export async function findHandleProblem(handle: string): Promise<string | undefined> {
  await wait();

  return TAKEN_HANDLES.includes(handle) ? 'This handle is taken' : undefined;
}

export function saveProfile(profile: Profile): Promise<Profile> {
  return answer(profile);
}
