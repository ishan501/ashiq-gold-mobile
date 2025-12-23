import { Product } from '@models';
import type { RootStateType } from '../Store';

type LiveRatesSelectorsType = {
  getLoading: (state: RootStateType) => boolean;
  getProductsList: (state: RootStateType) => Product[];
};

const LiveRatesSelectors: LiveRatesSelectorsType = {
  getLoading: (state) => state.products.isLoading,
  getProductsList: (state) => state.products.productsList
};

export default LiveRatesSelectors;
