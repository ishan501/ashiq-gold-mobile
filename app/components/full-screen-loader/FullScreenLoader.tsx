import React, { useImperativeHandle, useState, createRef, type RefObject } from 'react';
import { View, ActivityIndicator } from 'react-native';
import {
  useAppSelector,
  LiveRatesSelectors,
  ProductsSelectors,
  NotificationsSelectors,
  NewsSelectors,
  AboutUsSelectors,
  BankDetailsSelectors,
  RateAlertSelectors
} from '@redux-tl';
import { Colors } from '@theme';
import styles from './FullScreenLoaderStyles';

export type LoaderRef = {
  show: () => void;
  hide: () => void;
};

export const loaderRef: RefObject<LoaderRef> = createRef();

const FullScreenLoader = () => {
  const [forceLoading, setForceLoading] = useState(false);
  const isLoading = useAppSelector(LiveRatesSelectors.getLoading);
  const isProductsLoading = useAppSelector(ProductsSelectors.getLoading);
  const isNotificationsLoading = useAppSelector(NotificationsSelectors.getLoading);
  const isNewsLoading = useAppSelector(NewsSelectors.getLoading);
  const isAboutUsLoading = useAppSelector(AboutUsSelectors.getLoading);
  const isBankDetailsLoading = useAppSelector(BankDetailsSelectors.getLoading);
  const isRateAlertLoading = useAppSelector(RateAlertSelectors.getLoading);

  useImperativeHandle(loaderRef, () => {
    return {
      show: () => setForceLoading(true),
      hide: () => setForceLoading(false)
    };
  });

  if (
    !forceLoading &&
    !isLoading &&
    !isProductsLoading &&
    !isNotificationsLoading &&
    !isNewsLoading &&
    !isAboutUsLoading &&
    !isBankDetailsLoading &&
    !isRateAlertLoading
  )
    return <></>;
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={Colors.light.white} />
    </View>
  );
};

export default FullScreenLoader;
