import { ErrorResponse, Product } from '@models';

export type ProductStateType = {
  isLoading: boolean;
  error?: ErrorResponse;
  productsList: Product[];
};

const INITIAL_STATE: ProductStateType = {
  isLoading: false,
  error: undefined,
  productsList: []
};

export default INITIAL_STATE;
