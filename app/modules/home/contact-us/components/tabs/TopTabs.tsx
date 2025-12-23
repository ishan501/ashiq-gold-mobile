import React from 'react';
import { View, Pressable } from 'react-native';
import icons from '@assets/icons';
import { BaseIcon } from '@components/base-icon';
import { useTheme } from '@hooks';
import styleSheet from './TopTabsStyles';

type IContent = {
  selectedTab: number;
  onTabChange: (val: number) => void;
};

const TopTabs = ({ selectedTab, onTabChange }: IContent) => {
  const { styles, colors } = useTheme(styleSheet);

  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.tabItem, selectedTab === 0 && styles.selectedTab]}
        onPress={() => onTabChange(0)}
      >
        <BaseIcon
          color={selectedTab === 0 ? colors.secondary : colors.white}
          name={icons.location}
          size={28}
        />
      </Pressable>
      <Pressable
        style={[styles.tabItem, selectedTab === 1 && styles.selectedTab]}
        onPress={() => onTabChange(1)}
      >
        <BaseIcon
          color={selectedTab === 1 ? colors.secondary : colors.white}
          name={icons.contactUs}
          size={30}
        />
      </Pressable>
    </View>
  );
};

export default TopTabs;
