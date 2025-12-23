import React from 'react';
import { BackgroundView } from '@components/background-view';
import { Content } from '@components/content';
import { useTheme } from '@hooks';
import RateAlertContent from './RateAlertContent';
import styleSheet from './RateAlertStyles';
import { CustomHeader } from '@components';
import { Strings } from '@constants';
import { View } from 'native-base';

const RateAlertScreen = () => {
  const { styles } = useTheme(styleSheet);

  return (
    <View style={styles.rootBgContainer}>
      <BackgroundView style={styles.container}>
        <CustomHeader showBack title={Strings.Tabs.rateAlert} />
        <Content style={styles.contentContainer} containerStyle={styles.innerContainer}>
          <RateAlertContent />
        </Content>
      </BackgroundView>
    </View>
  );
};

export default RateAlertScreen;
