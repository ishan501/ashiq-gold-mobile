import type { RootStateType } from '../Store';

type RateAlertSelectorsType = {
  getLoading: (state: RootStateType) => boolean;
  setRateAlert: (state: RootStateType) => string | null | undefined;
};

const BankDetailsSelectors: RateAlertSelectorsType = {
  getLoading: (state) => state.rateAlert.isLoading,
  setRateAlert: (state) => state.rateAlert.data
};

export default BankDetailsSelectors;
