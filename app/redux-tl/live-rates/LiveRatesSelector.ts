import { type LiveRatesItem } from '@models/LiveRatesResponse';
import { CurrencyItem } from 'models';
import type { RootStateType } from '../Store';

type LiveRatesSelectorsType = {
  getLoading: (state: RootStateType) => boolean;
  getLiveRatesList: (state: RootStateType) => LiveRatesItem | undefined;
  getCurrencyList: (state: RootStateType) => CurrencyItem[] | undefined;
  getSelectedCurrency: (state: RootStateType) => CurrencyItem | undefined;
};

const LiveRatesSelectors: LiveRatesSelectorsType = {
  getLoading: (state) => state.liveRates.isLoading,
  getLiveRatesList: (state) => state.liveRates.liveRatesList,
  getCurrencyList: (state) => state.liveRates.currencyList,
  getSelectedCurrency: (state) => state.liveRates.selectedCurrency
};

export default LiveRatesSelectors;
