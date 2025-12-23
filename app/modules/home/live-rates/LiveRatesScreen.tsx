import React, { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Content } from '@components/content';
import { Strings } from '@constants';
import { useTheme } from '@hooks';
import { LiveRatesListing } from './LiveRatesListing';
import styleSheet from './LiveRatesStyles';
import images from '@assets/images';
import { FlagsList } from './flags-list';
import { CustomHeader } from '@components/custom-header';
import PagerView, { PagerViewOnPageSelectedEvent } from 'react-native-pager-view';
import { TopTabs } from './tabs';
import { useTopTab } from './tabs/useTopTab';
import { ProductsListing } from '../products/ProductsListing';
import { MarketCloseTimer } from './market-close-timer';
import FastImage from 'react-native-fast-image';
import MarqueeView from 'react-native-marquee-view';
import useNews from '../news/useNews';
import { buildContactedString } from '@utils';

const LiveRateScreen = () => {
  const { styles, colors } = useTheme(styleSheet);
  const pagerRef = useRef<any>();
  const { selectedTab, onTabChange } = useTopTab();
  const [isMarketClosed, setMarketClosed] = useState<boolean>(false);

  const { newsList } = useNews();
  const newsString = buildContactedString(newsList);

  const liveRateHeaderStyle = StyleSheet.flatten([
    styles.liveRateHeader,
    isMarketClosed && styles.liveRateHeaderMarketOpen
  ]);

  return (
    <LinearGradient
      useAngle
      angle={0}
      colors={[colors.green2, colors.green2, colors.green1]}
      style={styles.flex}
    >
      {/* <FastImage
        source={images.mainBg}
        resizeMode="cover"
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%'
        }}
      /> */}
      <Content isView style={{ backgroundColor: colors.transparent }}>
        <CustomHeader isDropdown isCenter />
        {/* <FlagsList /> */}
        <View style={styles.contentContainer}>
          <TopTabs {...{ selectedTab, onTabChange, pagerRef }} />
          <PagerView
            ref={pagerRef}
            style={{ flex: 1 }}
            initialPage={0}
            onPageSelected={(prop: PagerViewOnPageSelectedEvent) => {
              onTabChange(prop.nativeEvent.position);
            }}
          >
            <View key="Pager1" style={{ flex: 1 }}>
              <LiveRatesListing />
            </View>
            <View key="Pager2" style={{ flex: 1 }}>
              <ProductsListing />
            </View>
          </PagerView>
        </View>

        {/* <View style={liveRateHeaderStyle}>
          <MarketCloseTimer setMarketClosed={setMarketClosed} />
        </View> */}
      </Content>
      <View style={{ flexDirection: 'row' }}>
        <LinearGradient
          useAngle
          angle={0}
          colors={[colors.yellow1, colors.yellow2]}
          style={styles.news2Container}
        >
          {/* <Text style={styles.bannerText}>{newsString}</Text> */}
          <Text style={styles.news2Text}>NEWS</Text>
        </LinearGradient>
        <MarqueeView speed={0.15} autoPlay style={styles.bottomContainer}>
          <View style={styles.bannerContainer}>
            {/* <Text style={styles.bannerText}>{newsString}</Text> */}
            <Text style={styles.bannerText}>{newsString}</Text>
          </View>
        </MarqueeView>
      </View>
    </LinearGradient>
  );
};

export default LiveRateScreen;
