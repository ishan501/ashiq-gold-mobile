import {
  createSlice,
  type ActionReducerMapBuilder,
  type Draft,
  type PayloadAction
} from '@reduxjs/toolkit';
import Toast from 'react-native-toast-message';
import { createAsyncThunkWithCancelToken, unauthorizedAPI } from '@configs';
import { ErrorResponse, NewsResponse } from '@models';
import { ToastTypeEnum } from '../../configs/ToastConfig';
import { APIConst, ToolkitAction } from '../../constants';
import INITIAL_STATE, { type NewsStateType } from './NewsInitial';

const newsListRequest = createAsyncThunkWithCancelToken<NewsResponse>(
  ToolkitAction.news,
  'POST',
  APIConst.news,
  NewsResponse,
  unauthorizedAPI
);

const newsSlice = createSlice({
  name: 'news',
  initialState: INITIAL_STATE,
  reducers: {},
  extraReducers: (builder: ActionReducerMapBuilder<NewsStateType>) => {
    //products list
    builder.addCase(newsListRequest.pending, (state: Draft<NewsStateType>) => {
      if (state.newsList.length > 0) return;
      state.isLoading = true;
    });
    builder.addCase(
      newsListRequest.fulfilled,
      (state: Draft<NewsStateType>, action: PayloadAction<NewsResponse>) => {
        const start = action.meta?.arg?.data?.start;
        const dataPayload = action.payload.data ?? [];
        state.isLoading = false;
        state.newsList = start === 0 ? dataPayload : [...(state.newsList ?? []), ...dataPayload];
      }
    );
    builder.addCase(
      newsListRequest.rejected,
      (state: Draft<NewsStateType>, action: PayloadAction<ErrorResponse | undefined>) => {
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

export const NewsReducer = newsSlice.reducer;

export const NewsActions = {
  ...newsSlice.actions,
  newsListRequest
};
