import type { RootStateType } from '../Store';

type BankDetailsSelectorsType = {
  getLoading: (state: RootStateType) => boolean;
  getBankDetails: (state: RootStateType) => string | null | undefined;
};

const BankDetailsSelectors: BankDetailsSelectorsType = {
  getLoading: (state) => state.bankDetails.isLoading,
  getBankDetails: (state) => state.bankDetails.data
};

export default BankDetailsSelectors;
