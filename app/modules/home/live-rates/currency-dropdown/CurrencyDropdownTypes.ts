import { CurrencyItem } from '@models/CurrencyResponse';

export type CurrencyHookReturnType = {
  currencyList?: CurrencyItem[];
  value?: CurrencyItem;
  onChange: (item: CurrencyItem) => void;
};
