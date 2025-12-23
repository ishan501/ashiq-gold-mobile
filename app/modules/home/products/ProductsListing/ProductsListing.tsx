import React from 'react';
import { FlatList, Image, Text, View } from 'react-native';
import { EmptyList } from '@components/empty-list';
import { Strings } from '@constants';
import { useTheme } from '@hooks';
import useProducts from '../useProducts';
import styleSheet from './ProductsListingStyles';

const Separator = () => {
  const { styles } = useTheme(styleSheet);
  return <View style={styles.itemSeparator} />;
};

const ProductsListing = () => {
  const { styles } = useTheme(styleSheet);
  const { productsList, fetchProductsList, isRefreshing, isLoading } = useProducts();
  return (
    <FlatList
      stickyHeaderHiddenOnScroll
      bouncesZoom={false}
      bounces={false}
      contentContainerStyle={styles.listContainer}
      refreshing={isRefreshing}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={!isLoading ? <EmptyList /> : <></>}
      data={productsList}
      keyExtractor={(item, index) => item?.code ?? '' + index}
      renderItem={({ item }) => (
        <View style={styles.itemContainer}>
          <Image resizeMode="cover" style={styles.image} source={{ uri: item.image }} />
          <View style={styles.itemSubContainer}>
            <View style={styles.itemPadding}>
              <Text style={styles.name}>{item.name}</Text>
              <View style={styles.itemQualitiesContainer}>
                <View style={styles.flexRow}>
                  <Text style={styles.itemLabelText}>
                    {Strings.Products.purity}
                    {':'}
                  </Text>
                  <Text style={styles.itemValueText}>{`${item.purity}`}</Text>
                </View>
                <View style={styles.flexRow}>
                  <Text style={styles.itemLabelText}>
                    {Strings.Products.shape}
                    {':'}
                  </Text>
                  <Text style={styles.itemValueText}>{`${item.shape}`}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      )}
      ItemSeparatorComponent={Separator}
      onRefresh={() => {
        fetchProductsList(true);
      }}
    />
  );
};

export default ProductsListing;
