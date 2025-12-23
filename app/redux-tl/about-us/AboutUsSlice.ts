import {
  createSlice,
  type ActionReducerMapBuilder,
  type Draft,
  type PayloadAction
} from '@reduxjs/toolkit';
import Toast from 'react-native-toast-message';
import { createAsyncThunkWithCancelToken, unauthorizedAPI } from '@configs';
import { AboutUsResponse, ErrorResponse } from '@models';
import { ToastTypeEnum } from '../../configs/ToastConfig';
import { APIConst, ToolkitAction } from '../../constants';
import INITIAL_STATE, { type AboutUsStateType } from './AboutUsInitial';

const aboutUsRequest = createAsyncThunkWithCancelToken<AboutUsResponse>(
  ToolkitAction.aboutUs,
  'POST',
  APIConst.aboutUs,
  AboutUsResponse,
  unauthorizedAPI
);

const aboutUsSlice = createSlice({
  name: 'aboutUs',
  initialState: INITIAL_STATE,
  reducers: {},
  extraReducers: (builder: ActionReducerMapBuilder<AboutUsStateType>) => {
    //products list
    builder.addCase(aboutUsRequest.pending, (state: Draft<AboutUsStateType>) => {
      state.isLoading = true;
    });
    builder.addCase(
      aboutUsRequest.fulfilled,
      (state: Draft<AboutUsStateType>, action: PayloadAction<AboutUsResponse>) => {
        state.isLoading = false;
        state.data = action.payload.data;
      }
    );
    builder.addCase(
      aboutUsRequest.rejected,
      (state: Draft<AboutUsStateType>, action: PayloadAction<ErrorResponse | undefined>) => {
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

export const AboutUsReducer = aboutUsSlice.reducer;

export const AboutUsActions = {
  ...aboutUsSlice.actions,
  aboutUsRequest
};
