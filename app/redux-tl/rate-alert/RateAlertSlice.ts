import {
  createSlice,
  type ActionReducerMapBuilder,
  type Draft,
  type PayloadAction
} from '@reduxjs/toolkit';
import Toast from 'react-native-toast-message';
import { createAsyncThunkWithCancelToken, unauthorizedAPI } from '@configs';
import { RateAlertResponse, ErrorResponse } from '@models';
import { ToastTypeEnum } from '../../configs/ToastConfig';
import { APIConst, ToolkitAction } from '../../constants';
import INITIAL_STATE, { type RateAlertStateType } from './RateAlertInitial';

const rateAlertRequest = createAsyncThunkWithCancelToken<RateAlertResponse>(
  ToolkitAction.rateAlert,
  'POST',
  APIConst.setAlert,
  RateAlertResponse,
  unauthorizedAPI
);

const rateAlertSlice = createSlice({
  name: 'rateAlert',
  initialState: INITIAL_STATE,
  reducers: {},
  extraReducers: (builder: ActionReducerMapBuilder<RateAlertStateType>) => {
    builder.addCase(rateAlertRequest.pending, (state: Draft<RateAlertStateType>) => {
      state.isLoading = true;
    });
    builder.addCase(
      rateAlertRequest.fulfilled,
      (state: Draft<RateAlertStateType>, action: PayloadAction<RateAlertResponse>) => {
        state.isLoading = false;
        state.data = action.payload.data;

        Toast.show({
          text1: 'Rate alert added successfully',
          type: ToastTypeEnum.Success
        });
      }
    );
    builder.addCase(
      rateAlertRequest.rejected,
      (state: Draft<RateAlertStateType>, action: PayloadAction<ErrorResponse | undefined>) => {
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

export const RateAlertReducer = rateAlertSlice.reducer;

export const RateAlertActions = {
  ...rateAlertSlice.actions,
  rateAlertRequest
};
