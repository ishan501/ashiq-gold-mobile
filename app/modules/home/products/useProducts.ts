import { useCallback, useEffect, useRef, useState } from 'react';
import { AppConst } from '@constants';
import { Product, ProductsResponse } from '@models';
import {
  useAppDispatch,
  useAppSelector,
  LiveRatesSelectors,
  ProductsActions,
  ProductsSelectors
} from '@redux-tl';
import type { APIDispatch } from '@configs';

type ProductsHookReturnType = {
  productsList: Product[];
  fetchProductsList: (refresh: boolean) => void;
  isRefreshing: boolean;
  isLoading: boolean;
};

export default function useProducts(): ProductsHookReturnType {
  const dispatch = useAppDispatch();
  const refProductsDispatch = useRef<APIDispatch<ProductsResponse>>();
  const productsList = useAppSelector(ProductsSelectors.getProductsList);
  const currencyValue = useAppSelector(LiveRatesSelectors.getSelectedCurrency);
  const isLoading = useAppSelector(ProductsSelectors.getLoading);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchProductsList = useCallback(
    (refresh = false) => {
      try {
        if (refresh) setIsRefreshing(true);
        refProductsDispatch.current = dispatch(
          ProductsActions.productsListRequest({
            data: {
              currencyValue: currencyValue?.symbol ?? null,
              api_token: AppConst.token
            }
          })
        );
        if (refresh) setIsRefreshing(false);
      } catch (e) {
        if (isRefreshing) {
          setIsRefreshing(false);
        }
      }
    },
    [currencyValue?.symbol, dispatch, isRefreshing]
  );

  useEffect(() => {
    fetchProductsList();
  }, [fetchProductsList]);

  useEffect(() => {
    return () => {
      refProductsDispatch?.current?.abort();
    };
  }, []);

  return {
    productsList,
    fetchProductsList,
    isRefreshing,
    isLoading
  };
}
