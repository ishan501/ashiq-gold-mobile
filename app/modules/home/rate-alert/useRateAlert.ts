import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DeviceEventEmitter } from 'react-native';
import { loaderRef } from '@components/full-screen-loader/FullScreenLoader';
import { AppConst } from '@constants';
import { useFcmToken, usePrevious, useThrottledCallback, useValueChanged } from '@hooks';
import { RateAlertResponse } from '@models';
import { useAppDispatch, useAppSelector, RateAlertActions, LiveRatesSelectors } from '@redux-tl';
import type { HeaderRateListing, RateAlertHookReturnType } from './types';
import type { APIDispatch } from '@configs';

export default function useRateAlert(enableLiveRate = false): RateAlertHookReturnType {
  const dispatch = useAppDispatch();
  const refRateAlertDispatch = useRef<APIDispatch<RateAlertResponse>>();
  const [headerLiveRatesList, setHeaderLiveRatesList] = useState<HeaderRateListing[]>([]);
  const [dropdownValue, setDropdownValue] = useState<HeaderRateListing | undefined>(undefined);
  const [rateInput, setRateInput] = useState('0');
  const { getToken } = useFcmToken();

  const sellRate = useMemo(() => {
    const item = headerLiveRatesList?.find(
      (metal: HeaderRateListing) => metal?.identifier === dropdownValue?.identifier
    );
    if (item) {
      return item?.sell_rate;
    }
    return undefined;
  }, [headerLiveRatesList, dropdownValue?.identifier]);

  const currencyValue = useAppSelector(LiveRatesSelectors.getSelectedCurrency);
  const isCurrencyChanged = useValueChanged(currencyValue?.symbol);

  const previousSellRate = usePrevious(sellRate, isCurrencyChanged);

  const isSellValueChanged = previousSellRate && previousSellRate !== sellRate;

  const formattedRate = (rateText: string) => {
    return rateText.replace(/,/g, '');
  };

  const isLower = useMemo(() => {
    let dropDownRate = Number(formattedRate(sellRate ?? '0'));
    return Number(rateInput ?? 0) < dropDownRate ? 'lower' : 'higher';
  }, [rateInput, sellRate]);

  const onDropdownValueChange = useCallback(
    (item: HeaderRateListing) => {
      if (item.identifier === dropdownValue?.identifier) return;
      setDropdownValue(item);
      onRateChange(item.sell_rate);
    },
    [dropdownValue?.header_name]
  );

  const onRateChange = useCallback((text: string) => {
    let rate = formattedRate(text);
    const validated = rate.match(/^(\d*\.{0,1}\d{0,2}$)/);
    if (validated) {
      setRateInput(rate);
    }
  }, []);

  useEffect(() => {
    if (headerLiveRatesList?.length > 0 && !dropdownValue) {
      loaderRef.current?.hide();
      let rate = formattedRate(headerLiveRatesList[0].sell_rate);
      onRateChange(rate);
      setDropdownValue(headerLiveRatesList[0]);
    }
  }, [rateInput, dropdownValue, headerLiveRatesList]);

  const updateLiveRateList = useCallback((data: HeaderRateListing[]) => {
    setHeaderLiveRatesList(data);
  }, []);

  const getRateItemList = useCallback(() => {
    loaderRef.current?.show();
    DeviceEventEmitter.addListener('liverate', updateLiveRateList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (enableLiveRate) getRateItemList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enableLiveRate]);

  const setLiveRateAlert = useThrottledCallback(async () => {
    let token = await getToken();
    // console.log('token', token);
    // console.log('measurement', dropdownValue?.identifier);
    // console.log('target_value', rateInput);
    // console.log('target_case', isLower);
    if (!token || !dropdownValue?.identifier) return;
    refRateAlertDispatch.current = dispatch(
      RateAlertActions.rateAlertRequest({
        data: {
          api_token: AppConst.token,
          user_fcm_token: token,
          measurement: dropdownValue?.identifier,
          target_value: rateInput,
          target_case: isLower
        }
      })
    );
  }, [dispatch, isLower, rateInput, dropdownValue?.identifier]);

  useEffect(() => {
    return () => {
      refRateAlertDispatch?.current?.abort();
    };
  }, []);

  // const twoPointDecimal = (number: string) => Number(number).toFixed(2);

  const increaseRate = useCallback(() => {
    let num = Number(rateInput);
    num = num + 0.1;
    num.toFixed(2);
    setRateInput(num.toFixed(2));
  }, [rateInput]);

  const decreaseRate = useCallback(() => {
    let num = Number(rateInput);
    num = num - 0.1;
    if (num <= 0) {
      setRateInput('0');
      return;
    }
    num.toFixed(2);
    setRateInput(num.toFixed(2));
  }, [rateInput]);

  return {
    rateInput,
    onRateChange,
    increaseRate,
    decreaseRate,
    setLiveRateAlert,
    sellRate,
    headerLiveRatesList,
    dropdownValue,
    onDropdownValueChange,
    isSellValueChanged,
    previousSellRate
  };
}
