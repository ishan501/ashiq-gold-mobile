import React from 'react';
import { View, Pressable, Text, Image } from 'react-native';
import Icons from 'react-native-vector-icons/Ionicons';
import images from '@assets/images';
import { AppConst, Strings } from '@constants';
import { useTheme } from '@hooks';
import { moderateScale } from '@theme';
import { LinkingType, openUrl } from '@utils/LinkingUtils';
import styleSheet from './TopTabsStyles';
import icons from '@assets/icons';
import { BaseIcon } from '@components';
import { rawNumber } from '@utils/CommonUtils';
type IContent = {
  selectedTab: number;
  onTabChange: (val: number) => void;
};

const TopTabs = ({ selectedTab, onTabChange, pagerRef }: IContent) => {
  const { styles, colors } = useTheme(styleSheet);
  const whatsappIconStyle = [{ color: colors.white }];

  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.tabItem, selectedTab === 0 && styles.selectedTab]}
        onPress={() => {
          // pagerRef?.current?.setPage(0);
          requestAnimationFrame(() => {
            onTabChange(0);
            pagerRef.current?.setPage(0);
          });
        }}
      >
        <Text
          style={[styles.tabText, selectedTab === 0 && styles.selectedTabText]}
        >{`${Strings.Tabs.liveRates?.toUpperCase?.()}`}</Text>
      </Pressable>
      <Pressable
        style={[styles.tabItem, selectedTab === 1 && styles.selectedTab]}
        onPress={() => {
          // pagerRef?.current?.setPage(1);
          requestAnimationFrame(() => {
            onTabChange(1);
            pagerRef.current?.setPage(1);
          });
        }}
      >
        <Text
          style={[styles.tabText, selectedTab === 1 && styles.selectedTabText]}
        >{`${Strings.Tabs.products?.toUpperCase?.()}`}</Text>
      </Pressable>
      {/* <View style={styles.spacing} />
      <Pressable
        style={[styles.callIcon, styles.whatsappIcon]}
        onPress={() => {
          openUrl(rawNumber(AppConst.WHATSAPP_NO), LinkingType.WHATSAPP);
        }}
      >
        <Icons name={'logo-whatsapp'} size={moderateScale(26)} style={whatsappIconStyle} />
      </Pressable> */}
    </View>
  );
};

export default TopTabs;
