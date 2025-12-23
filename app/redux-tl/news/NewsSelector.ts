import { Product } from '@models';
import type { RootStateType } from '../Store';

type NewsSelectorsType = {
  getLoading: (state: RootStateType) => boolean;
  getNewsList: (state: RootStateType) => Product[];
};

const NewsSelectors: NewsSelectorsType = {
  getLoading: (state) => state.news.isLoading,
  getNewsList: (state) => state.news.newsList
};

export default NewsSelectors;
