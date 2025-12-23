import {
  createSlice,
  type ActionReducerMapBuilder,
  type Draft,
  type PayloadAction
} from '@reduxjs/toolkit';
import Toast from 'react-native-toast-message';
import { createAsyncThunkWithCancelToken, unauthorizedAPI } from '@configs';
import { BankDetailsResponse, ErrorResponse } from '@models';
import { ToastTypeEnum } from '../../configs/ToastConfig';
import { APIConst, ToolkitAction } from '../../constants';
import INITIAL_STATE, { type BankDetailsStateType } from './BankDetailsInitial';

const bankDetailsRequest = createAsyncThunkWithCancelToken<BankDetailsResponse>(
  ToolkitAction.bankDetails,
  'POST',
  APIConst.bankDetails,
  BankDetailsResponse,
  unauthorizedAPI
);

const bankDetailsSlice = createSlice({
  name: 'bankDetails',
  initialState: INITIAL_STATE,
  reducers: {},
  extraReducers: (builder: ActionReducerMapBuilder<BankDetailsStateType>) => {
    //products list
    builder.addCase(bankDetailsRequest.pending, (state: Draft<BankDetailsStateType>) => {
      state.isLoading = true;
    });
    builder.addCase(
      bankDetailsRequest.fulfilled,
      (state: Draft<BankDetailsStateType>, action: PayloadAction<BankDetailsResponse>) => {
        state.isLoading = false;
        state.data = action.payload.data;
      }
    );
    builder.addCase(
      bankDetailsRequest.rejected,
      (state: Draft<BankDetailsStateType>, action: PayloadAction<ErrorResponse | undefined>) => {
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

export const BankDetailsReducer = bankDetailsSlice.reducer;

export const BankDetailsActions = {
  ...bankDetailsSlice.actions,
  bankDetailsRequest
};
