import { ErrorResponse } from '@models';

export type AboutUsStateType = {
  isLoading: boolean;
  error?: ErrorResponse;
  data?: string | null | undefined;
};

const INITIAL_STATE: AboutUsStateType = {
  isLoading: false,
  error: undefined,
  data: null
};

export default INITIAL_STATE;
