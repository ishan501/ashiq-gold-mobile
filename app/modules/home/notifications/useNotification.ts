import { useCallback, useEffect, useRef, useState } from 'react';
import { AppConst } from '@constants';
import { NotificationsResponse, Notification } from '@models';
import {
  useAppDispatch,
  useAppSelector,
  NotificationsSelectors,
  NotificationsActions
} from '@redux-tl';
import type { APIDispatch } from '@configs';

type NotificationHookReturnType = {
  notificationList: Notification[];
  fetchNotificationsList: (refreshing: boolean) => void;
  isRefreshing: boolean;
  isLoading: boolean;
  isNotificationPaginate: boolean;
  onEndReached: () => void;
};

export default function useNotification(): NotificationHookReturnType {
  const dispatch = useAppDispatch();
  const refNotificationsDispatch = useRef<APIDispatch<NotificationsResponse>>();
  const notificationList = useAppSelector(NotificationsSelectors.getNotificationsList);
  const isLoading = useAppSelector(NotificationsSelectors.getLoading);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [notificationCount, setNotificationCount] = useState(0);
  const [isNotificationPaginate, setNotificationPaginate] = useState(false);

  const onEndReached = useCallback(() => {
    if (!isLoading) {
      setNotificationPaginate(true);
      setNotificationCount(notificationList.length);
    }
  }, [notificationList.length, isLoading]);

  const fetchNotificationsList = useCallback(
    (refresh = false) => {
      try {
        if (refresh) setIsRefreshing(true);
        refNotificationsDispatch.current = dispatch(
          NotificationsActions.notificationsListRequest({
            data: {
              api_token: AppConst.token,
              start: refresh ? 0 : notificationCount
            }
          })
        );
        setNotificationPaginate(false);
        if (refresh) setIsRefreshing(false);
      } catch (e) {
        if (isRefreshing) {
          setIsRefreshing(false);
        }
        setNotificationPaginate(false);
      }
    },
    [dispatch, isRefreshing, notificationCount]
  );

  useEffect(() => {
    fetchNotificationsList();
  }, [fetchNotificationsList]);

  useEffect(() => {
    return () => {
      refNotificationsDispatch?.current?.abort();
    };
  }, []);

  return {
    notificationList,
    fetchNotificationsList,
    isRefreshing,
    isLoading,
    onEndReached,
    isNotificationPaginate
  };
}
