import moment from 'moment';
import React from 'react';
import { ActivityIndicator, FlatList, RefreshControl, Text, View } from 'react-native';
import { EmptyList } from '@components/empty-list';
import { useTheme } from '@hooks';
import useNews from '../useNews';
import styleSheet from './NewsListingStyles';

const Separator = () => {
  const { styles } = useTheme(styleSheet);
  return <View style={styles.itemSeparator} />;
};

const NotificationsListing = () => {
  const { styles, colors } = useTheme(styleSheet);
  const { newsList, fetchNewsList, isRefreshing, isLoading, isNewsPaginate, onEndReached } =
    useNews();
  return (
    <FlatList
      showsVerticalScrollIndicator
      bouncesZoom={false}
      indicatorStyle="white"
      style={styles.flatList}
      contentContainerStyle={styles.listContainer}
      refreshing={isRefreshing}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          tintColor={colors.white}
          colors={[colors.white]}
          onRefresh={() => {
            fetchNewsList(true);
          }}
        />
      }
      ListEmptyComponent={!isLoading ? <EmptyList /> : <></>}
      data={newsList}
      keyExtractor={(item, index) => `${item?.id?.toString()}${index.toString()}`}
      renderItem={({ item }) => (
        <View style={styles.itemContainer}>
          <Text style={styles.itemTitle}>{item.subject}</Text>
          <Text style={styles.itemDate}>
            {`${moment.unix(item.time!).format('D MMM YYYY')} at ${moment
              .unix(item.time!)
              .format('hh:mm A')}`}
          </Text>
        </View>
      )}
      ItemSeparatorComponent={Separator}
      ListFooterComponent={
        !isNewsPaginate ? null : (
          <View style={styles.footerIndicator}>
            <ActivityIndicator size={'large'} />
          </View>
        )
      }
      onEndReached={onEndReached}
      onEndReachedThreshold={0.6}
    />
  );
};

export default NotificationsListing;
