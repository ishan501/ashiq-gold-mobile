import _ from 'lodash';
import React, { memo } from 'react';
import { Text, View, type TextStyle, FlatList } from 'react-native';
import { Strings } from '@constants';
import { usePrevious, useTheme, useValueChanged } from '@hooks';
import { LiveRatesSelectors, useAppSelector } from '@redux-tl';
import { OzItem } from '../oz-item';
import useLiveRates from '../useLiveRate';
import styleSheet from './LiveRateListingStyles';
import type { LiveRatesItem } from '@models/LiveRatesResponse';

const Separator = () => {
  const { styles } = useTheme(styleSheet);
  return (
    <View style={styles.itemSeparatorBg}>
      <View style={styles.itemSeparator} />
    </View>
  );
};

const ListItem = memo(({ item, index }: LiveRatesItem) => {
  const { styles, colors } = useTheme(styleSheet);
  const currencyValue = useAppSelector(LiveRatesSelectors.getSelectedCurrency);
  const isCurrencyChanged = useValueChanged(currencyValue?.symbol);

  const previousSellRate = usePrevious(item?.sell_rate, isCurrencyChanged);
  const previousBuyRate = usePrevious(item?.buy_rate, isCurrencyChanged);
  const isSellValueChanged = previousSellRate && previousSellRate !== item.sell_rate;
  const isBuyValueChanged = previousBuyRate && previousBuyRate !== item.buy_rate;

  const sellValueStyle = [
    styles.sellBuyRate,
    styles.sellBuyValueRate,
    isSellValueChanged && {
      color: item?.sell_rate! > previousSellRate ? colors.rateGreen : colors.rateRed
    }
  ] as TextStyle;

  const sellValueViewStyle = [
    styles.rateTextContainer
    // isSellValueChanged && {
    //   backgroundColor: item?.sell_rate! > previousSellRate ? colors.darkGreen : colors.red
    // }
  ] as TextStyle;

  const buyValueStyle = [
    styles.sellBuyRate,
    styles.sellBuyValueRate,
    isBuyValueChanged && {
      color: item?.buy_rate! > previousBuyRate ? colors.rateGreen : colors.rateRed
    }
  ] as TextStyle;

  const buyValueViewStyle = [
    styles.rateTextContainer
    // isBuyValueChanged && {
    //   backgroundColor: item?.buy_rate! > previousBuyRate ? colors.darkGreen : colors.red
    // }
  ] as TextStyle;

  const rootStyle = [[styles.itemContainer, index % 2 === 0 && styles.item2Bg]];
  return (
    <View style={rootStyle}>
      <View style={[styles.valueItemRow, styles.nounCurrencyFlex]}>
        <View style={styles.productView}>
          <Text
            style={styles.noun}
            adjustsFontSizeToFit
            numberOfLines={2}
          >{`${item.name_website?.toUpperCase()}`}</Text>
          {/* <Text adjustsFontSizeToFit style={styles.nameWebsite} numberOfLines={2}>{`${
            item?.name_app?.toUpperCase() ?? ''
          }`}</Text> */}
        </View>
      </View>
      <View style={[styles.valueItemRow, styles.nounCurrencyFlex]}>
        <View style={styles.productView}>
          <Text
            style={styles.noun}
            adjustsFontSizeToFit
            numberOfLines={2}
          >{`${item.name_app?.toUpperCase()}`}</Text>
          {/* <Text adjustsFontSizeToFit style={styles.nameWebsite} numberOfLines={2}>{`${
            item?.name_app?.toUpperCase() ?? ''
          }`}</Text> */}
        </View>
      </View>

      <View style={styles.currencyContainer}>
        <View style={styles.currencyInnerContainer}>
          <Text style={styles.currencyText} numberOfLines={1} adjustsFontSizeToFit>
            {item?.currency}
          </Text>
        </View>
      </View>
      {/* <View style={styles.rightBorderView} /> */}
      {/* <View style={[styles.valueItemRow, styles.priceValueFlex]}>
        <View style={styles.ratePadding}>
          <View style={styles.row}>
            <View style={buyValueViewStyle}>
              <Text allowFontScaling adjustsFontSizeToFit numberOfLines={1} style={buyValueStyle}>
                {item?.buy_rate}
              </Text>
            </View>
          </View>
          {!!item?.low && (
            <Text numberOfLines={1} style={styles.lowHighRate}>
              {`(${Strings.LiveRates.low} ${item?.low})`}
            </Text>
          )}
        </View>
      </View> */}
      {/* <View style={styles.rightBorderView} /> */}
      <View style={[styles.valueItemRow, styles.priceValueFlex]}>
        <View style={styles.ratePadding}>
          <View style={styles.row}>
            <View style={sellValueViewStyle}>
              <Text allowFontScaling adjustsFontSizeToFit numberOfLines={1} style={sellValueStyle}>
                {item?.sell_rate}
              </Text>
            </View>
          </View>
          {/* {!!item?.high && (
            <Text numberOfLines={1} style={styles.lowHighRate}>
              {`(${Strings.LiveRates.high} ${item?.high})`}
            </Text>
          )} */}
        </View>
      </View>
    </View>
  );
});

const HeaderComponent = () => {
  const { styles, colors } = useTheme(styleSheet);
  const currencyValue = useAppSelector(LiveRatesSelectors.getSelectedCurrency);
  return (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeaderContainer}>
        <View style={styles.gradiantHeader}>
          {/* <View style={styles.cellView}> */}
          <Text style={styles.header}>{'PRODUCT' ?? ''}</Text>
          {/* </View> */}
        </View>
      </View>
      <View style={styles.headerRightBorder} />
      {/* <View style={{ flex: 0.12 }} /> */}
      <View style={styles.priceBuyContainer}>
        {/* <View style={[styles.cellView, styles.cellViewBid]}> */}
        <Text style={styles.sellBuy}>
          {`${Strings.LiveRates.bid.toUpperCase()} (${Strings.LiveRates.sell.toUpperCase()})`}
          {/* {!!currencyValue && (
            <Text
              style={styles.headerPriceAEDText}
            >{`(${currencyValue?.symbol?.toUpperCase()})`}</Text>
          )} */}
        </Text>
        {/* </View> */}
      </View>
      <View style={styles.headerRightBorder} />
      <View style={styles.priceBuyContainer}>
        {/* <View style={[styles.cellView, styles.cellViewBid]}> */}
        <Text style={styles.sellBuy}>
          {`${Strings.LiveRates.ask.toUpperCase()} (${Strings.LiveRates.buy.toUpperCase()})`}
          {/* {!!currencyValue && (
            <Text
              style={styles.headerPriceAEDText}
            >{`(${currencyValue?.symbol?.toUpperCase()})`}</Text>
          )} */}
        </Text>
        {/* </View> */}
      </View>
      {/* <View style={styles.headerRightBorder} /> */}
    </View>
  );
};

const LiveRatesListing = () => {
  const { styles } = useTheme(styleSheet);
  const { liveRatesList } = useLiveRates();

  return (
    <>
      <OzItem />
      <View style={styles.flatListView}>
        {/* <HeaderComponent /> */}
        <FlatList
          style={styles.flatList}
          bouncesZoom={false}
          zoomScale={0}
          alwaysBounceVertical={false}
          maxToRenderPerBatch={15}
          bounces={false}
          showsVerticalScrollIndicator={false}
          data={liveRatesList}
          contentContainerStyle={styles.flatListContent}
          keyExtractor={(item, index) => item?.name_app + index}
          renderItem={({ item, index }) => <ListItem {...{ item, index }} />}
          // stickyHeaderIndices={[0]}
          ItemSeparatorComponent={Separator}
          // ListHeaderComponent={
          //   <>
          //     <HeaderComponent />
          //   </>
          // }
        />
      </View>
    </>
  );
};

export default LiveRatesListing;
