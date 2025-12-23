import moment from 'moment';
import React from 'react';
import { ActivityIndicator, FlatList, RefreshControl, Text, View } from 'react-native';
import { EmptyList } from '@components/empty-list';
import { useTheme } from '@hooks';
import useNotification from '../useNotification';
import styleSheet from './NotificationListingStyles';

const Separator = () => {
  const { styles } = useTheme(styleSheet);
  return <View style={styles.itemSeparator} />;
};

const NotificationsListing = () => {
  const { styles, colors } = useTheme(styleSheet);
  const {
    notificationList,
    fetchNotificationsList,
    isRefreshing,
    isLoading,
    isNotificationPaginate,
    onEndReached
  } = useNotification();
  return (
    <FlatList
      showsVerticalScrollIndicator={notificationList.length > 0}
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
            fetchNotificationsList(true);
          }}
        />
      }
      ListEmptyComponent={!isLoading ? <EmptyList /> : <></>}
      data={notificationList}
      keyExtractor={(item, index) => `${item?.id?.toString()}${index.toString()}`}
      renderItem={({ item }) => (
        <View style={styles.itemContainer}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.itemDescription}>{item.description}</Text>
          <Text style={styles.itemDate}>
            {`${moment(item.created_at).format('D MMM YYYY')} at ${moment(item.created_at).format(
              'hh:mm A'
            )}`}
          </Text>
        </View>
      )}
      ItemSeparatorComponent={Separator}
      ListFooterComponent={
        !isNotificationPaginate ? null : (
          <View style={styles.footerIndicator}>
            <ActivityIndicator size={'large'} />
          </View>
        )
      }
      onEndReached={onEndReached}
      onEndReachedThreshold={0.7}
    />
  );
};

export default NotificationsListing;
