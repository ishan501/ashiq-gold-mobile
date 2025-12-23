import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@hooks';
import styleSheet from './MarketCloseTimerStyles';
import useMarketCloseTimer from './useMarketCloseTimer';
import Icons from 'react-native-vector-icons/Ionicons';
import { moderateScale } from '@theme';

const MarketCloseTimer = ({ setMarketClosed }) => {
  const { styles, colors } = useTheme(styleSheet);
  const marketOpeningTime = useMarketCloseTimer(setMarketClosed);

  if (!marketOpeningTime) {
    return <></>;
  }
  return (
    <View style={styles.container}>
      <View style={styles.marketCloseView}>
        <Icons name={'notifications'} size={moderateScale(15)} style={styles.bellIcon} />
        <Text style={styles.marketCloseText}>{'Market Closed'}</Text>
      </View>
      <View style={styles.flex}>
        <Text style={styles.openingTimeText}>{`Opening in\n${marketOpeningTime}`}</Text>
      </View>
    </View>
  );
};

export default MarketCloseTimer;
