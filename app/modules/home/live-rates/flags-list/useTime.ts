import moment from 'moment-timezone';
import { useEffect, useState } from 'react';
import images from '@assets/images';
import type { TimeHookReturnType } from './FlagListTypes';

const tz = {
  us: {
    time: 'America/New_York',
    image: images.us
  },
  uk: {
    time: 'Europe/London',
    image: images.uk
  },
  uae: {
    time: 'Asia/Dubai',
    image: images.uae
  }
};

export default function useTime(country: any): TimeHookReturnType {
  const [time, setTime] = useState<string>('');
  const [day, setDay] = useState<string>('');
  const image = tz[country].image;
  useEffect(() => {
    const interval = setInterval(() => {
      const timer = moment.tz(moment(), tz[country].time).format('hh:mm:ss A');
      const day = moment.tz(moment(), tz[country].time).format('dddd');
      setTime(timer);
      setDay(day);
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [time, country]);

  return {
    time,
    day,
    image
  };
}
