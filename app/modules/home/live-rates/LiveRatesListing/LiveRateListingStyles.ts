import { Platform, StyleSheet } from 'react-native';
import Fonts from '@assets/fonts';
import fonts from '@assets/fonts';
import { horizontalScale, moderateScale, verticalScale, width } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    cellView: {
      alignSelf: 'center',
      backgroundColor: colors.secondary,
      width: horizontalScale(80),
      paddingVertical: verticalScale(4),
      borderRadius: moderateScale(16)
    },
    cellViewBid: {
      width: horizontalScale(100)
    },
    currency: {
      color: colors.text,
      flex: 0.4,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(12)
    },
    flatList: {
      overflow: 'hidden',
      flexGrow: 1
      // borderBottomEndRadius: moderateScale(18),
      // borderBottomStartRadius: moderateScale(18)
    },
    flatListView: {
      flex: 1,
      // backgroundColor: colors.liveRate.tableBg,
      overflow: 'hidden',
      borderColor: colors.yellowBorder,
      borderWidth: 1,
      borderRadius: moderateScale(6)
      // borderBottomEndRadius: 0,
      // borderBottomStartRadius: 0
    },
    flatListContent: {
      // borderWidth: 1,
      // borderTopWidth: 0,
      // borderColor: colors.white
      // borderRadius: moderateScale(12)
    },
    flex5: {
      flex: 0.5
    },
    gradiantHeader: {
      paddingVertical: horizontalScale(4)
    },
    header: {
      color: colors.white,
      fontFamily: Fonts.semiBold,
      alignSelf: 'left',
      paddingLeft: horizontalScale(12),
      fontSize: moderateScale(17)
    },
    headerPriceAEDText: {
      fontSize: moderateScale(13)
    },
    itemContainer: {
      // paddingBottom: verticalScale(5),
      // backgroundColor: colors.tableRowBackground,
      alignItems: 'center',
      flexDirection: 'row'
    },
    item2Bg: {
      backgroundColor: colors.greenBg
    },
    itemSeparatorBg: {},
    itemSeparator: {
      width: '100%',
      alignSelf: 'center',
      height: 1,
      backgroundColor: colors.yellowBorder
    },
    lowHighRate: {
      textAlign: 'center',
      color: colors.liveRate.tableMetalText,
      fontFamily: Fonts.medium,
      fontSize: moderateScale(12.5),
      marginTop: 2
    },
    lowHighText: {
      color: colors.text,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(13)
    },
    measurement: {
      color: colors.text,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(14),
      textAlign: 'center',
      textAlignVertical: 'center'
    },
    measurementView: {
      alignItems: 'center',
      flex: 0.6,
      justifyContent: 'center',
      width: '100%'
    },
    noun: {
      color: colors.white,
      fontFamily: Fonts.semiBold,
      fontSize: moderateScale(15)
    },
    nameWebsite: {
      color: colors.liveRate.tableMetalText,
      fontFamily: Fonts.semiBold,
      fontSize: moderateScale(14)
    },
    productView: {
      marginLeft: horizontalScale(12),
      marginRight: horizontalScale(4),
      minHeight: verticalScale(40),
      paddingVertical: verticalScale(8)
    },
    nounCurrencyFlex: {
      flex: 0.34
    },
    priceBuyContainer: {
      alignItems: 'center',
      flex: 0.4,
      height: '100%',
      flexDirection: 'row',
      justifyContent: 'center'
    },
    priceValueFlex: {
      flex: 0.4,
      flexDirection: 'row',
      justifyContent: 'center',
      overflow: 'hidden'
    },
    ratePadding: {
      // paddingLeft: horizontalScale(22)
    },
    row: {
      alignItems: 'flex-end',
      flexDirection: 'row',
      // justifyContent: 'flex-end'
      justifyContent: 'center'
    },
    sectionContainer: {
      borderTopStartRadius: moderateScale(6),
      borderTopEndRadius: moderateScale(6),
      borderBottomWidth: 1,
      overflow: 'hidden',
      height: moderateScale(42),
      borderColor: colors.white,
      alignItems: 'center',
      backgroundColor: colors.primary,
      flexDirection: 'row'
    },
    sectionHeaderContainer: {
      flex: 0.34
    },
    sectionList: { flexGrow: 1 },
    sectionSeparator: {
      backgroundColor: colors.black,
      borderColor: colors.black,
      marginVertical: verticalScale(4)
    },
    sellBuy: {
      textAlign: 'center',
      color: colors.white,
      fontFamily: Fonts.semiBold,
      fontSize: moderateScale(17)
    },
    sellBuyRate: {
      color: colors.black,
      fontFamily: Fonts.bold,
      fontSize: moderateScale(19, 0.6),
      width: '100%'
    },
    sellBuyValueRate: {
      width: (width - horizontalScale(12)) / 3.5,
      textAlign: 'right',
      fontVariant: ['tabular-nums'],
      // backgroundColor: 'red',
      fontSize: moderateScale(18, 0.6),
      fontFamily: Fonts.bold,
      color: colors.yellowTexT
    },
    sellBuyRowHeaderContainer: {
      flex: 0.5
    },
    sellBuyValueFlex: {
      flex: 0.65
    },
    valueItemRow: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    weightContainer: {
      flex: 0.25,
      flexDirection: 'row',
      justifyContent: 'center'
    },
    weightValueFlex: {
      flex: 0.25,
      flexDirection: 'row',
      justifyContent: 'center'
    },
    // Dummy border data
    dummyBorderContainer: { position: 'absolute', height: '100%', width: '100%' },
    dummyBorderRow: { flexDirection: 'row', flex: 1 },
    dummyBorderMetalFlex: {
      flex: 0.4,
      alignItems: 'flex-end'
    },
    dummyBorderPriceFlex: {
      flex: 0.3,
      alignItems: 'flex-end'
    },
    dummyBorder: { backgroundColor: colors.white, height: '100%', width: StyleSheet.hairlineWidth },
    flex: {
      flex: 1,
      marginTop: verticalScale(8)
    },
    rightBorderView: {
      height: '100%',
      backgroundColor: colors.white,
      width: 1
    },
    headerRightBorder: {
      height: '100%',
      backgroundColor: colors.white,
      width: 1
    },
    rateTextContainer: {
      alignSelf: 'center'
      // backgroundColor: colors.secondary
      // borderRadius: moderateScale(8),
      // paddingHorizontal: horizontalScale(10),
      // paddingHorizontal: horizontalScale(6)
      // paddingVertical: verticalScale(6)
    },
    currencyContainer: {
      flex: 0.1,
      height: '100%',
      paddingRight: 4
    },
    currencyInnerContainer: {
      flex: 1,
      justifyContent: 'center',
      alignContent: 'center'
    },
    currencyText: {
      fontSize: moderateScale(14),
      color: colors.white,
      fontFamily: Fonts.medium,
      textAlign: 'center',
      textAlignVertical: 'center'
    }
  });

export default styles;
