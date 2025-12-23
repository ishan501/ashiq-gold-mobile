import {
  createSlice,
  type ActionReducerMapBuilder,
  type Draft,
  type PayloadAction
} from '@reduxjs/toolkit';
import Toast from 'react-native-toast-message';
import { createAsyncThunkWithCancelToken, unauthorizedAPI } from '@configs';
import { ErrorResponse, ProductsResponse } from '@models';
import { ToastTypeEnum } from '../../configs/ToastConfig';
import { APIConst, ToolkitAction } from '../../constants';
import INITIAL_STATE, { type ProductStateType } from './ProductsInitial';

const productsListRequest = createAsyncThunkWithCancelToken<ProductsResponse>(
  ToolkitAction.products,
  'POST',
  APIConst.products,
  ProductsResponse,
  unauthorizedAPI
);

const productsSlice = createSlice({
  name: 'products',
  initialState: INITIAL_STATE,
  reducers: {},
  extraReducers: (builder: ActionReducerMapBuilder<ProductStateType>) => {
    //products list
    builder.addCase(productsListRequest.pending, (state: Draft<ProductStateType>) => {
      state.isLoading = true;
    });
    builder.addCase(
      productsListRequest.fulfilled,
      (state: Draft<ProductStateType>, action: PayloadAction<ProductsResponse>) => {
        state.isLoading = false;
        state.productsList = action.payload.data ?? [];
      }
    );
    builder.addCase(
      productsListRequest.rejected,
      (state: Draft<ProductStateType>, action: PayloadAction<ErrorResponse | undefined>) => {
        state.isLoading = false;
        state.error = action.payload;
        Toast.show({
          text1: action.payload?.message ?? '',
          type: ToastTypeEnum.Error
        });
      }
    );
  }
});

export const ProductsReducer = productsSlice.reducer;

export const ProductsActions = {
  ...productsSlice.actions,
  productsListRequest
};
