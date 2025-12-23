import React from 'react';
import { View } from 'react-native';
import { BackgroundView } from '@components/background-view';
import { useTheme } from '@hooks';
import { ContactInfo, MeetWorkplace, TopTabs } from './components';
import { useTopTab } from './components/tabs/useTopTab';
import styleSheet from './ContactUsStyles';
import { CustomHeader } from '@components';
import { Strings } from '@constants';

const ContactUsScreen = () => {
  const { styles } = useTheme(styleSheet);
  const { selectedTab, getContentViewStyle, getContentPointeEvent, onTabChange } = useTopTab();

  return (
    <View style={styles.rootBgContainer}>
      <BackgroundView style={styles.container}>
        <CustomHeader title={Strings.Tabs.contactUs} />
        <TopTabs {...{ selectedTab, onTabChange }} />
        <View pointerEvents={getContentPointeEvent(0)} style={getContentViewStyle(0)}>
          <MeetWorkplace isTabSelected={selectedTab === 0} />
        </View>
        <View pointerEvents={getContentPointeEvent(1)} style={getContentViewStyle(1)}>
          <ContactInfo isTabSelected={selectedTab === 1} />
        </View>
      </BackgroundView>
    </View>
  );
};

export default ContactUsScreen;
