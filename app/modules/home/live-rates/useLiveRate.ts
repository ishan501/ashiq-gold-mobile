import { findIndex } from 'lodash';
import { useCallback, useEffect, useRef, useState } from 'react';
import EventSource, { type EventSourceListener } from 'react-native-sse';
import 'react-native-url-polyfill/auto'; // Use URL polyfill in React Native
import { loaderRef } from '@components/full-screen-loader/FullScreenLoader';
import { AppConst } from '@constants';
import { useAppState } from '@hooks';
import { type LiveRatesItem, Item } from '@models/LiveRatesResponse';
import { LiveRatesSelectors, useAppSelector } from '@redux-tl';
import { DeviceEventEmitter } from 'react-native';

type LiveRateHookReturnType = {
  liveRatesList: LiveRates[];
  ozGold: Item;
  ozSilver: Item;
};

type LiveRates = {
  title: string;
  data: Item[];
};

export default function useLiveRates(): LiveRateHookReturnType {
  const currencyValue = useAppSelector(LiveRatesSelectors.getSelectedCurrency);
  const [liveRatesList, setLiveRatesList] = useState<LiveRates[]>([]);
  const [headerLiveRatesList, setHeaderLiveRatesList] = useState<LiveRates[]>([]);
  const [isBackground, setIsBackground] = useState(false);
  const sslRef = useRef<any>(null);
  const [ozGold, setOzGold] = useState<Item>(null);
  const [ozSilver, setOzSilver] = useState<Item>(null);
  const ozGoldKey = '1_oz';
  const ozSilverKey = '1_oz_silver';
  useAppState({
    onBackground: () => {
      setIsBackground(true);
    },
    onForeground: () => {
      setIsBackground(false);
    }
  });

  const setOzFn = useCallback(
    (data: Item[]) => {
      try {
        const goldItem = data.find((item) => item.identifier === ozGoldKey);
        const silverItem = data.find((item) => item.identifier === ozSilverKey);
        setOzGold(goldItem);
        setOzSilver(silverItem);
        const filteredData = data.filter((item) => item.identifier !== ozGoldKey);
        setLiveRatesList(filteredData);

        const filteretdHeaderList = data.map((item) => {
          let header_name = item?.header?.toUpperCase() + ' ' + item?.name_app;
          return { header_name, sell_rate: item?.sell_rate, identifier: item?.identifier };
        });
        setHeaderLiveRatesList(filteretdHeaderList);
      } catch (error) {}
    },
    [setOzGold, setOzSilver]
  );

  useEffect(() => {
    const interval = setInterval(() => {
      if (headerLiveRatesList.length > 0) {
        DeviceEventEmitter.emit('liverate', headerLiveRatesList);
      }
    }, 150);
    return () => {
      clearInterval(interval);
    };
  }, [headerLiveRatesList]);

  const calculateLiveRate = useCallback(
    (data?: LiveRatesItem) => {
      if (!data) return;

      const sectionList: LiveRates[] = [];
      Object.entries(data).map((item) => {
        const value = { ...item[1] };
        if (sectionList.length === 0) {
          sectionList.push(value);
        } else {
          sectionList.push(value);
        }
      });
      setOzFn(sectionList);
    },
    [setOzFn]
  );

  const messageListener: EventSourceListener = useCallback(
    (event: any) => {
      try {
        if (!event && !event?.data) return;
        const data = JSON.parse(event.data);
        calculateLiveRate(data);
      } catch (e) {
        console.error(e);
      }
    },
    [calculateLiveRate]
  );

  const eventOpenListener: EventSourceListener = useCallback(() => {
    loaderRef.current?.hide();
    if (__DEV__) {
      // eslint-disable-next-line no-restricted-syntax
      console.log('SSE connection opened:');
    }
  }, []);

  const eventCloseListener: EventSourceListener = useCallback(() => {
    loaderRef.current?.hide();
    if (__DEV__) {
      // eslint-disable-next-line no-restricted-syntax
      console.log('SSE connection closed:');
    }
  }, []);

  const eventErrorListener: EventSourceListener = useCallback((event: any) => {
    loaderRef.current?.hide();
    if (__DEV__) {
      if (event.type === 'error') {
        console.error('Connection error:', event.message);
      } else if (event.type === 'exception') {
        console.error('Error:', event.message, event.error);
      }
    }
  }, []);

  useEffect(() => {
    if (isBackground) {
      return;
    }
    if (sslRef.current === null) {
      loaderRef.current?.show();
    }
    const url = new URL(AppConst.sseUrl);
    url.searchParams.append('api_token', AppConst.token);
    url.searchParams.append('currency', currencyValue?.symbol ?? '');
    const es = new EventSource(url);
    sslRef.current = es;

    es.addEventListener('open', eventOpenListener);
    es.addEventListener('close', eventCloseListener);
    es.addEventListener('message', messageListener);
    es.addEventListener('error', eventErrorListener);

    return () => {
      es.removeAllEventListeners();
      es.close();
      sslRef.current = null;
    };
  }, [
    isBackground,
    currencyValue,
    eventCloseListener,
    eventErrorListener,
    eventOpenListener,
    messageListener
  ]);

  return {
    liveRatesList,
    headerLiveRatesList,
    ozGold,
    ozSilver
  };
}
