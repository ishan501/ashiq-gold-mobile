import React from 'react';
import { BackgroundView } from '@components/background-view';
import { Content } from '@components/content';
import { useTheme } from '@hooks';
import { NotificationListing } from './notification-listing';
import styleSheet from './NotificationStyles';
import { Strings } from '@constants';
import { CustomHeader } from '@components';
import { View } from 'react-native';

const NotificationScreen = () => {
  const { styles } = useTheme(styleSheet);
  return (
    <View style={styles.rootBgContainer}>
      <BackgroundView style={styles.container}>
        <CustomHeader showBack title={Strings.Tabs.notifications} />
        <Content isView style={styles.contentContainer}>
          <NotificationListing />
        </Content>
      </BackgroundView>
    </View>
  );
};

export default NotificationScreen;
