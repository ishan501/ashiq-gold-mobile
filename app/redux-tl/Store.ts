import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import { AppConst } from '@constants';
import { reduxStorage } from '@services';
import { AboutUsReducer } from './about-us/AboutUsSlice';
import { BankDetailsReducer } from './bank-details';
import { LiveRatesReducer } from './live-rates/LiveRatesSlice';
import { NewsReducer } from './news/NewsSlice';
import { NotificationsReducer } from './notifications/NotificationsSlice';
import { ProductsReducer } from './products/ProductsSlice';
import { RateAlertReducer } from './rate-alert';

const persistConfig = {
  key: '@GoldRateToolkitCachePersist',
  version: 1,
  storage: reduxStorage,
  whitelist: ['auth'], // Whitelist (Save Specific Reducers)
  blacklist: ['nav', 'navigation'] // Blacklist (Don't Save Specific Reducers)
};

/**
 * Combining all the reducers into one reducer.
 */
const rootReducer = combineReducers({
  liveRates: LiveRatesReducer,
  products: ProductsReducer,
  notification: NotificationsReducer,
  news: NewsReducer,
  aboutUs: AboutUsReducer,
  bankDetails: BankDetailsReducer,
  rateAlert: RateAlertReducer
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

const middlewareList: Array<any> = [];
if (AppConst.isDevelopment) {
  /* Adding the redux-flipper middleware to the middleware list. */
  const createDebugger = require('redux-flipper').default;
  middlewareList.push(createDebugger());
}

const store = configureStore({
  reducer: persistedReducer,
  devTools: false,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: true,
      serializableCheck: false
      // {
      //   ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
      // }
    }).concat(middlewareList)
});

export const persistor = persistStore(store);

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootStateType = ReturnType<typeof store.getState>;

// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatchType = typeof store.dispatch;

// Enable persistence
export { store };
