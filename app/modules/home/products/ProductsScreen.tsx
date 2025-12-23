import React from 'react';
import { Text } from 'react-native';
import { BackgroundView } from '@components/background-view';
import { Content } from '@components/content';
import { Strings } from '@constants';
import { useTheme } from '@hooks';
import { ProductsListing } from './ProductsListing';
import styleSheet from './ProductsStyles';

const ProductsScreen = () => {
  const { styles } = useTheme(styleSheet);
  return (
    <BackgroundView style={styles.container}>
      <Content isView style={styles.contentContainer}>
        <Text style={styles.headerLiveRatesText}>{Strings.Tabs.products?.toUpperCase()}</Text>
        <ProductsListing />
      </Content>
    </BackgroundView>
  );
};

export default ProductsScreen;
