import { ErrorResponse, News } from '@models';

export type NewsStateType = {
  isLoading: boolean;
  error?: ErrorResponse;
  newsList: News[];
};

const INITIAL_STATE: NewsStateType = {
  isLoading: false,
  error: undefined,
  newsList: []
};

export default INITIAL_STATE;
