import { useState } from 'react';
import { PERIOD, TOPIC, type Period, type Topic } from './previewCopy';

const GOAL = 2000;
const SAVED = 0.62;
const DEPOSIT = 0.13;
const START_LIMIT = 60;

/** Both modes share one state, so a tap in one shows the change in the other. */
export function usePreviewState() {
  const [saved, setSaved] = useState(SAVED);
  const [period, setPeriod] = useState<Period>(PERIOD.month);
  const [topic, setTopic] = useState<Topic>(TOPIC.travel);
  const [hasAlerts, setHasAlerts] = useState(true);
  const [limit, setLimit] = useState(START_LIMIT);
  const [email, setEmail] = useState<string>();

  return {
    saved,
    /** Starts again once the goal is reached. */
    addMoney: () => setSaved((share) => (share >= 1 ? SAVED : Math.min(1, share + DEPOSIT))),
    savedAmount: Math.round(saved * GOAL),
    period,
    setPeriod,
    topic,
    setTopic,
    hasAlerts,
    setHasAlerts,
    limit,
    setLimit,
    email,
    setEmail,
  };
}

export type PreviewState = ReturnType<typeof usePreviewState>;
