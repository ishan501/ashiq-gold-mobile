import { ErrorResponse, Notification } from '@models';

export type NotificationsStateType = {
  isLoading: boolean;
  error?: ErrorResponse;
  notificationList: Notification[];
};

const INITIAL_STATE: NotificationsStateType = {
  isLoading: false,
  error: undefined,
  notificationList: []
};

export default INITIAL_STATE;
