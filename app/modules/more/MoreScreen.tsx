import React from 'react';
import { BackgroundView } from '@components/background-view';
import { Content } from '@components/content';
import { useTheme } from '@hooks';
import { MoreScreenListing } from './MoreScreenListing';
import styleSheet from './MoreScreenStyles';
import { Profile } from './profile';
import { CustomHeader } from '@components';
import { Strings } from '@constants';
import { View } from 'react-native';

const MoreScreen = () => {
  const { styles } = useTheme(styleSheet);
  return (
    <View style={styles.rootBgContainer}>
      <BackgroundView style={styles.container}>
        <CustomHeader title={Strings.Tabs.more} />
        <Profile />
        <Content isView style={styles.contentContainer}>
          <MoreScreenListing />
        </Content>
      </BackgroundView>
    </View>
  );
};

export default MoreScreen;
