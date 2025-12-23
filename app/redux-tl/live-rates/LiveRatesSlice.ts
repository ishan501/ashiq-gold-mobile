import {
  createSlice,
  type ActionReducerMapBuilder,
  type Draft,
  type PayloadAction
} from '@reduxjs/toolkit';
import _, { isEmpty } from 'lodash';
import Toast from 'react-native-toast-message';
import { createAsyncThunkWithCancelToken, unauthorizedAPI } from '@configs';
import {
  ErrorResponse,
  LiveRatesResponse,
  CurrencyResponse,
  CurrencyItem,
  AppVersionResponse
} from '@models';
import { ToastTypeEnum } from '../../configs/ToastConfig';
import { APIConst, ToolkitAction } from '../../constants';
import INITIAL_STATE, { type LiveRatesStateType } from './LiveRatesInitial';

const liveRatesListRequest = createAsyncThunkWithCancelToken<LiveRatesResponse>(
  ToolkitAction.liveRates,
  'POST',
  APIConst.liveRate,
  LiveRatesResponse,
  unauthorizedAPI
);

const currencyListRequest = createAsyncThunkWithCancelToken<CurrencyResponse>(
  ToolkitAction.currency,
  'POST',
  APIConst.currency,
  CurrencyResponse,
  unauthorizedAPI
);
const appVersionRequest = createAsyncThunkWithCancelToken<AppVersionResponse>(
  ToolkitAction.version,
  'POST',
  APIConst.version,
  AppVersionResponse,
  unauthorizedAPI
);

const liveRatesSlice = createSlice({
  name: 'live-rates',
  initialState: INITIAL_STATE,
  reducers: {
    setCurrencyValue(state, action: PayloadAction<CurrencyItem>) {
      state.selectedCurrency = action.payload;
    }
  },
  extraReducers: (builder: ActionReducerMapBuilder<LiveRatesStateType>) => {
    //live rates list
    builder.addCase(liveRatesListRequest.pending, (state: Draft<LiveRatesStateType>) => {
      state.isLoading = isEmpty(state.liveRatesList) ? true : false;
    });
    builder.addCase(
      liveRatesListRequest.fulfilled,
      (state: Draft<LiveRatesStateType>, action: PayloadAction<LiveRatesResponse>) => {
        state.isLoading = false;
        state.liveRatesList = action.payload.data ?? {};
      }
    );
    builder.addCase(
      liveRatesListRequest.rejected,
      (state: Draft<LiveRatesStateType>, action: PayloadAction<ErrorResponse | undefined>) => {
        state.isLoading = false;
        state.error = action.payload;
        const actionMeta: any = action;
        if (actionMeta?.meta?.aborted) return;
        Toast.show({
          text1: action.payload?.message ?? '',
          type: ToastTypeEnum.Error
        });
      }
    );
    //currency
    builder.addCase(currencyListRequest.pending, (_) => {});
    builder.addCase(
      currencyListRequest.fulfilled,
      (state: Draft<LiveRatesStateType>, action: PayloadAction<CurrencyResponse>) => {
        const { data } = action.payload;
        state.isLoading = false;
        const clonedData = _.cloneDeep(data) ?? [];
        const defaultIndex = _.findIndex(clonedData, { is_default: true });
        const defaultItem = clonedData.splice(defaultIndex, 1)[0];
        clonedData.unshift(defaultItem);
        state.currencyList = clonedData;

        if (data && data.length > 0) {
          state.selectedCurrency = _.find(data, (item) => item.is_default ?? false);
        }
      }
    );
    builder.addCase(
      currencyListRequest.rejected,
      (state: Draft<LiveRatesStateType>, action: PayloadAction<ErrorResponse | undefined>) => {
        state.isLoading = false;
        state.error = action.payload;
        Toast.show({
          text1: action.payload?.message ?? '',
          type: ToastTypeEnum.Error
        });
      }
    );
    //app version
    builder.addCase(appVersionRequest.pending, (_) => {});
    builder.addCase(
      appVersionRequest.fulfilled,
      (state: Draft<LiveRatesStateType>, action: PayloadAction<CurrencyResponse>) => {
        const { data } = action.payload;
        state.isLoading = false;
        state.currencyList = data ?? [];
        if (data && data.length > 0) {
          state.selectedCurrency = data[0];
        }
      }
    );
    builder.addCase(
      appVersionRequest.rejected,
      (state: Draft<LiveRatesStateType>, action: PayloadAction<ErrorResponse | undefined>) => {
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

export const LiveRatesReducer = liveRatesSlice.reducer;

export const LiveRatesActions = {
  ...liveRatesSlice.actions,
  liveRatesListRequest,
  currencyListRequest,
  appVersionRequest
};
