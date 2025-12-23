import { useCallback, useEffect, useRef } from 'react';
import { AppConst } from '@constants';
import { CurrencyItem, CurrencyResponse } from '@models';
import { LiveRatesSelectors, LiveRatesActions, useAppDispatch, useAppSelector } from '@redux-tl';
import type { CurrencyHookReturnType } from './CurrencyDropdownTypes';
import type { APIDispatch } from '@configs';

export default function useCurrency(): CurrencyHookReturnType {
  const refCurrencyValueDispatch = useRef<APIDispatch<CurrencyResponse>>();
  const currencyList = useAppSelector(LiveRatesSelectors.getCurrencyList);
  const value = useAppSelector(LiveRatesSelectors.getSelectedCurrency);
  const dispatch = useAppDispatch();

  useEffect(() => {
    refCurrencyValueDispatch.current = dispatch(
      LiveRatesActions.currencyListRequest({
        data: {
          api_token: AppConst.token
        }
      })
    );
  }, [dispatch]);

  const onChange = useCallback(
    (item: CurrencyItem) => {
      if (item.symbol === value?.symbol) return;
      dispatch(LiveRatesActions.setCurrencyValue(item));
    },
    [dispatch, value?.symbol]
  );

  return {
    value,
    onChange,
    currencyList
  };
}
