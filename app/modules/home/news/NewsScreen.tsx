import React from 'react';
import { BackgroundView } from '@components/background-view';
import { Content } from '@components/content';
import { useTheme } from '@hooks';
import { NewsListing } from './news-listing';
import styleSheet from './NewsStyles';
import { CustomHeader } from '@components';
import { Strings } from '@constants';
import { View } from 'react-native';

const NewsScreen = () => {
  const { styles } = useTheme(styleSheet);
  return (
    <View style={styles.rootBgContainer}>
      <BackgroundView style={styles.container}>
        <CustomHeader showBack title={Strings.Tabs.news} />
        <Content isView style={styles.contentContainer}>
          <NewsListing />
        </Content>
      </BackgroundView>
    </View>
  );
};

export default NewsScreen;
