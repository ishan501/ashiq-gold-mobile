import React from 'react';
import { Image, View, Text } from 'react-native';
import { useTheme } from '@hooks';
import styleSheet from './FlagListStyles';
import useTime from './useTime';
import type { FlagListType } from './FlagListTypes';

const FlagItem = ({ country }: FlagListType) => {
  const { time, image, day } = useTime(country);
  const { styles } = useTheme(styleSheet);
  return (
    <View style={styles.flagItemContainer}>
      <Image source={image} style={styles.countryImage} />
      <Text adjustsFontSizeToFit numberOfLines={1} style={styles.time}>
        {day}
      </Text>
      <Text adjustsFontSizeToFit numberOfLines={1} style={styles.time}>
        {time}
      </Text>
    </View>
  );
};

const FlagsList = () => {
  const { styles } = useTheme(styleSheet);
  return (
    <View style={styles.container}>
      <FlagItem country="uae" />
      <FlagItem country="uk" />
      <FlagItem country="us" />
    </View>
  );
};

export default FlagsList;
