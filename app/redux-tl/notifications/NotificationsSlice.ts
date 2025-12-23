import {
  createSlice,
  type ActionReducerMapBuilder,
  type Draft,
  type PayloadAction
} from '@reduxjs/toolkit';
import Toast from 'react-native-toast-message';
import { createAsyncThunkWithCancelToken, unauthorizedAPI } from '@configs';
import { ErrorResponse, NotificationsResponse } from '@models';
import { ToastTypeEnum } from '../../configs/ToastConfig';
import { APIConst, ToolkitAction } from '../../constants';
import INITIAL_STATE, { type NotificationsStateType } from './NotificationsInitial';

const notificationsListRequest = createAsyncThunkWithCancelToken<NotificationsResponse>(
  ToolkitAction.notification,
  'POST',
  APIConst.notifications,
  NotificationsResponse,
  unauthorizedAPI
);

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: INITIAL_STATE,
  reducers: {},
  extraReducers: (builder: ActionReducerMapBuilder<NotificationsStateType>) => {
    //products list
    builder.addCase(notificationsListRequest.pending, (state: Draft<NotificationsStateType>) => {
      if (state.notificationList.length > 0) return;
      state.isLoading = true;
    });
    builder.addCase(
      notificationsListRequest.fulfilled,
      (state: Draft<NotificationsStateType>, action: PayloadAction<NotificationsResponse>) => {
        const start = action.meta?.arg?.data?.start;
        const dataPayload = action.payload.data ?? [];
        state.isLoading = false;
        state.notificationList =
          start === 0 ? dataPayload : [...(state.notificationList ?? []), ...dataPayload];
      }
    );
    builder.addCase(
      notificationsListRequest.rejected,
      (state: Draft<NotificationsStateType>, action: PayloadAction<ErrorResponse | undefined>) => {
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

export const NotificationsReducer = notificationsSlice.reducer;

export const NotificationsActions = {
  ...notificationsSlice.actions,
  notificationsListRequest
};
