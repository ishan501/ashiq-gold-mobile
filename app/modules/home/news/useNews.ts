import { useCallback, useEffect, useRef, useState } from 'react';
import { AppConst } from '@constants';
import { NewsResponse, News } from '@models';
import { useAppDispatch, useAppSelector, NewsSelectors, NewsActions } from '@redux-tl';
import type { APIDispatch } from '@configs';

type NewsHookReturnType = {
  newsList: News[];
  fetchNewsList: (refreshing: boolean) => void;
  isRefreshing: boolean;
  isLoading: boolean;
  isNewsPaginate: boolean;
  onEndReached: () => void;
};

export default function useNews(): NewsHookReturnType {
  const dispatch = useAppDispatch();
  const refNewsDispatch = useRef<APIDispatch<NewsResponse>>();
  const newsList = useAppSelector(NewsSelectors.getNewsList);
  const isLoading = useAppSelector(NewsSelectors.getLoading);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [newsCount, setNewsCount] = useState(0);
  const [isNewsPaginate, setNewsPaginate] = useState(false);

  const onEndReached = useCallback(() => {
    if (!isLoading) {
      setNewsPaginate(true);
      setNewsCount(newsList.length);
    }
  }, [newsList.length, isLoading]);

  const fetchNewsList = useCallback(
    (refresh = false) => {
      try {
        if (refresh) {
          setIsRefreshing(true);
        }
        refNewsDispatch.current = dispatch(
          NewsActions.newsListRequest({
            data: {
              api_token: AppConst.token,
              start: refresh ? 0 : newsCount
            }
          })
        );
        setNewsPaginate(false);
        if (refresh) setIsRefreshing(false);
      } catch (e) {
        if (isRefreshing) {
          setIsRefreshing(false);
        }
        setNewsPaginate(false);
      }
    },
    [dispatch, isRefreshing, newsCount]
  );

  useEffect(() => {
    fetchNewsList();
  }, [fetchNewsList]);

  useEffect(() => {
    return () => {
      refNewsDispatch?.current?.abort();
    };
  }, []);

  return {
    newsList,
    fetchNewsList,
    isRefreshing,
    isLoading,
    isNewsPaginate,
    onEndReached
  };
}
