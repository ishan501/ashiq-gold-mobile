import { CurrencyItem, ErrorResponse } from '@models';
import { type LiveRatesItem } from '@models/LiveRatesResponse';

export type LiveRatesStateType = {
  isLoading: boolean;
  error?: ErrorResponse;
  liveRatesList: LiveRatesItem;
  currencyList: CurrencyItem[];
  selectedCurrency?: CurrencyItem;
};

const INITIAL_STATE: LiveRatesStateType = {
  isLoading: false,
  error: undefined,
  liveRatesList: {},
  currencyList: [],
  selectedCurrency: undefined
};

export default INITIAL_STATE;
