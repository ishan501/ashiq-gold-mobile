import { Product } from '@models';
import type { RootStateType } from '../Store';

type NotificationsSelectorsType = {
  getLoading: (state: RootStateType) => boolean;
  getNotificationsList: (state: RootStateType) => Product[];
};

const NotificationsSelectors: NotificationsSelectorsType = {
  getLoading: (state) => state.notification.isLoading,
  getNotificationsList: (state) => state.notification.notificationList
};

export default NotificationsSelectors;
