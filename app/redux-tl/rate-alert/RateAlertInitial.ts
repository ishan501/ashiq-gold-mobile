import { ErrorResponse } from '@models';

export type RateAlertStateType = {
  isLoading: boolean;
  error?: ErrorResponse;
  data?: string | null | undefined;
};

const INITIAL_STATE: RateAlertStateType = {
  isLoading: false,
  error: undefined,
  data: null
};

export default INITIAL_STATE;
