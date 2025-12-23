import _ from 'lodash';
import React from 'react';
import { Text, View, type TextStyle, Image } from 'react-native';
import icons from '@assets/icons';
import { BaseIcon } from '@components/base-icon';
import { Strings } from '@constants';
import { usePrevious, useTheme, useValueChanged } from '@hooks';
import { SocialIcon } from '@modules/home/contact-us/components/contact-info/ContactInfo';
import { LiveRatesSelectors, useAppSelector } from '@redux-tl';
import { openUrl, LinkingType } from '@utils';
import useLiveRates from '../useLiveRate';
import styleSheet from './OzItemStyles';
import type { Item } from '@models/LiveRatesResponse';
import LinearGradient from 'react-native-linear-gradient';
import { moderateScale } from '@theme';

interface OZContainerProps {
  item: Item;
  title: string;
}

const OZContainer = React.memo(({ item, title }: OZContainerProps) => {
  const { styles, colors } = useTheme(styleSheet);
  const currencyValue = useAppSelector(LiveRatesSelectors.getSelectedCurrency);
  const isCurrencyChanged = useValueChanged(currencyValue?.symbol);

  const currentSellRate = _.toNumber(_.replace(String(item?.sell_rate ?? ''), /,/g, ''));
  const currentBuyRate = _.toNumber(_.replace(String(item?.buy_rate ?? ''), /,/g, ''));
  const previousSellRate = usePrevious(currentSellRate, isCurrencyChanged);
  const previousBuyRate = usePrevious(currentBuyRate, isCurrencyChanged);
  const isSellValueChanged = previousSellRate && previousSellRate !== currentSellRate;
  const isBuyValueChanged = previousBuyRate && previousBuyRate !== currentBuyRate;
  const sellValueStyle = [
    styles.sellBuyRate,
    isSellValueChanged && {
      color: currentSellRate > previousSellRate ? colors.rateGreen : colors.rateRed
    },
    {
      textAlign: 'right'
    }
  ] as TextStyle;

  const buyValueStyle = [
    styles.sellBuyRate,
    isBuyValueChanged && {
      color: currentBuyRate > previousBuyRate ? colors.rateGreen : colors.rateRed
    },
    {
      textAlign: 'left'
    }
  ] as TextStyle;
  return (
    <View style={styles.ozMainColumn}>
      {/* <Text style={styles.ozHeaderText}>{`${title} OUNCE`}</Text> */}
      {/* SPOT RATE GOLD OZ with gradient background */}
      <View style={styles.spotRateGradientWrapper}>
        <LinearGradient
          colors={['#D79E35', '#FACE6E']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.spotRateGradient}
        >
          <Text style={styles.spotRateText}>SPOT RATE GOLD OZ</Text>
        </LinearGradient>
      </View>
      <View style={styles.ozMainRow}>
        <View
          style={{
            flex: 1,
            // backgroundColor: 'black',
            overflow: 'hidden'
            // marginHorizontal: horizontalScale(6)
            // borderRadius: moderateScale(12)
          }}
        >
          <View style={styles.ozHeaderContainer}>
            <Text
              style={styles.ozHeaderBidAskText}
            >{`${Strings.LiveRates.bid.toUpperCase()} SELL`}</Text>
          </View>
          {/* <Text style={styles.titleText}>{`${title} OZ`}</Text> */}
          <View style={styles.ozBuyTextContainer}>
            <Text numberOfLines={1} adjustsFontSizeToFit style={buyValueStyle}>
              {item?.buy_rate}
            </Text>
            {/* <View
              style={[
                styles.ozHighLowContainer,
                {
                  justifyContent: 'flex-start'
                }
              ]}
            >
              <Image
                source={icons.low}
                style={{ width: moderateScale(13), height: moderateScale(13) }}
              />
              <Text
                style={[
                  styles.ozHighText,
                  {
                    color: colors.red
                  }
                ]}
              >
                {' '}
                {Strings.LiveRates.low.toUpperCase()}
              </Text>
              <Text style={styles.ozHighLowValueText}>{item?.low}</Text>
            </View> */}
          </View>
        </View>
        <View style={styles.ozDivider} />
        <View
          style={{
            flex: 1,
            // justifyContent: 'flex-end',
            // alignItems: 'flex-end',
            // backgroundColor: 'black',
            overflow: 'hidden'
            // borderRadius: moderateScale(12)
          }}
        >
          <View style={styles.ozHeaderContainer}>
            {/* <Text style={styles.ozHeaderText}>{`Oz`}</Text> */}
            <Text
              style={[styles.ozHeaderBidAskText, { textAlign: 'right' }]}
            >{`${Strings.LiveRates.ask.toUpperCase()} BUY`}</Text>
          </View>
          {/* <Text style={styles.titleText}>{`${title} OZ`}</Text> */}
          <View style={[styles.ozBuyTextContainer, { alignItems: 'flex-end' }]}>
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              style={[
                sellValueStyle,
                {
                  textAlign: 'right'
                }
              ]}
            >
              {item?.sell_rate}
            </Text>
          </View>
          {/* <View style={[styles.ozHighLowContainer, { justifyContent: 'flex-end' }]}>
              <Image
                source={icons.high}
                style={{ width: moderateScale(13), height: moderateScale(13) }}
              />
              <Text style={styles.ozHighText}> {Strings.LiveRates.high.toUpperCase()}</Text>
              <Text style={styles.ozHighLowValueText}>{item?.high}</Text>
            </View> */}
        </View>
      </View>
      <View style={styles.ozHorizontalDivider} />
      <View style={styles.ozMainRow}>
        <View
          style={{
            flex: 1,
            // backgroundColor: 'black',
            overflow: 'hidden'
            // marginHorizontal: horizontalScale(6)
            // borderRadius: moderateScale(12)
          }}
        >
          <View style={{}}>
            {/* <Text style={styles.titleText}>{`${title} OZ`}</Text> */}
            <View
              style={[
                styles.ozHighLowContainer,
                {
                  justifyContent: 'flex-start'
                }
              ]}
            >
              <Image
                source={icons.low}
                style={{
                  tintColor: colors.red,
                  width: moderateScale(13),
                  height: moderateScale(13)
                }}
              />
              <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                style={[
                  styles.ozHighText,
                  {
                    color: colors.red
                  }
                ]}
              >
                {' '}
                {Strings.LiveRates.low.toUpperCase()}
              </Text>
              <Text style={styles.ozHighLowValueText}>{item?.low}</Text>
            </View>
          </View>
        </View>
        <View
          style={{
            flex: 1,
            // backgroundColor: 'black',
            overflow: 'hidden'
            // borderRadius: moderateScale(12)
          }}
        >
          <View style={{}}>
            <View style={[styles.ozHighLowContainer, { justifyContent: 'flex-end' }]}>
              <Image
                source={icons.high}
                style={{
                  tintColor: colors.rateGreen,
                  width: moderateScale(13),
                  height: moderateScale(13)
                }}
              />
              <Text style={styles.ozHighText}> {Strings.LiveRates.high.toUpperCase()}</Text>
              <Text style={styles.ozHighLowValueText}>{item?.high}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
});

const OzItem = React.memo(() => {
  const { styles } = useTheme(styleSheet);
  const { ozGold } = useLiveRates();
  return (
    <View style={styles.ozRootContainer}>
      {!!ozGold && <OZContainer item={ozGold} title="GOLD" />}
      {/* {!!ozGold && !!ozSilver && <View style={styles.ozDivider} />}
      {!!ozSilver && <OZContainer item={ozSilver} title="SILVER" />} */}
    </View>
  );
});

export default OzItem;
