import { useCallback, useState } from 'react';
import type { CalendarHookReturnType } from './types';

const CALENDAR_URL = 'https://www.forexfactory.com/calendar';

export default function useCalendar(): CalendarHookReturnType {
  const [loading, setLoading] = useState(true);
  const [resetKey, setResetKey] = useState(0);

  const calendarUrl = CALENDAR_URL;

  const onWebViewLoad = useCallback(() => {
    setLoading(false);
  }, []);

  const resetWebView = useCallback(() => {
    setResetKey((prev) => prev + 1);
    setLoading(true);
  }, []);

  return {
    calendarUrl,
    loading,
    onWebViewLoad,
    resetKey,
    resetWebView
  };
}
