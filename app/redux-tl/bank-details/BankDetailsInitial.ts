import { ErrorResponse } from '@models';

export type BankDetailsStateType = {
  isLoading: boolean;
  error?: ErrorResponse;
  data?: string | null | undefined;
};

const INITIAL_STATE: BankDetailsStateType = {
  isLoading: false,
  error: undefined,
  data: null
};

export default INITIAL_STATE;
