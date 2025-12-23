import moment from 'moment-timezone';
import { useCallback, useEffect, useState } from 'react';
import type { MarketCloseTimerHookReturnType } from './MarketCloseTimerTypes';

export default function useMarketCloseTimer(setMarketClosed): MarketCloseTimerHookReturnType {
  const [marketOpeningTime, setMarketOpeningTime] = useState<string | null>(null);
  const getFormattedTime = useCallback((time: any) => {
    const duration = moment.duration(time);
    const days = duration.days();
    const hours = duration.hours();
    const minutes = duration.minutes();
    const seconds = duration.seconds();

    let formattedTime = '';
    if (days >= 1) {
      formattedTime = `${days} Day${days !== 1 ? 's' : ''}, ${hours} Hour${
        hours > 1 ? 's' : ''
      }, ${minutes} min`;
    } else if (hours >= 1) {
      formattedTime = `${hours} Hour${hours > 1 ? 's' : ''}, ${minutes} min`;
    } else if (minutes >= 1) {
      formattedTime = `${minutes} Minute${minutes > 1 ? 's' : ''}`;
    } else {
      formattedTime = `${seconds}s`;
    }
    return formattedTime;
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      try {
        const closingTime = '1:00 am';
        const openingTime = '2:00 am';
        const timezone = 'Asia/Dubai';

        const openingMoment = moment.tz(openingTime, 'h:mm a', timezone);
        const closingMoment = moment.tz(closingTime, 'h:mm a', timezone);

        const currentTime = moment().tz(timezone);

        const isWithinClosingHours = currentTime.isBetween(
          closingMoment,
          openingMoment,
          null,
          '[]'
        );
        const isWeekend = currentTime.day() === 6 || currentTime.day() === 0;
        const marketIsClosed = !isWeekend ? isWithinClosingHours : isWeekend;
        setMarketClosed(marketIsClosed);
        if (!marketIsClosed) {
          setMarketOpeningTime(null);
          return;
        }

        if (isWeekend) {
          let nextMonday = currentTime.clone();
          nextMonday.day(1); // Set to Monday
          nextMonday.hour(0).minute(0).second(0).millisecond(0); // Set time to 12:00 am
          if (nextMonday.isBefore(currentTime)) {
            nextMonday.add(1, 'weeks');
          }
          const timeUntilMonday = nextMonday.diff(currentTime);
          setMarketOpeningTime(getFormattedTime(timeUntilMonday));
        } else if (currentTime.isBefore(openingMoment)) {
          const timeUntilOpening = openingMoment.diff(currentTime);
          setMarketOpeningTime(getFormattedTime(timeUntilOpening));
        }
      } catch (e) {
        console.error(e);
      }
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [getFormattedTime, setMarketClosed, setMarketOpeningTime]);

  return marketOpeningTime;
}
