import { Platform, StyleSheet } from 'react-native';
import Fonts from '@assets/fonts';
import fonts from '@assets/fonts';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    spotRateGradientWrapper: {
      alignSelf: 'center',
      borderBottomEndRadius: moderateScale(16),
      borderBottomStartRadius: moderateScale(16),
      overflow: 'hidden',
      marginBottom: verticalScale(10)
    },
    spotRateGradient: {
      paddingHorizontal: horizontalScale(24),
      paddingVertical: verticalScale(6),
      justifyContent: 'center',
      alignItems: 'center'
    },
    spotRateText: {
      color: colors.black,
      fontFamily: fonts.secondaryBold,
      fontSize: moderateScale(16)
    },
    ozRootContainer: {
      marginBottom: verticalScale(12)
    },
    ozHeaderBidAskText: {
      marginTop: verticalScale(4),
      color: colors.yellowTexT,
      fontSize: moderateScale(16),
      fontFamily: fonts.extraBold,
      textAlign: 'left',
      flex: 1
    },
    titleText: {
      color: colors.white,
      alignSelf: 'center',
      fontFamily: Fonts.bold,
      fontSize: moderateScale(16)
    },
    ozBuyText: {
      color: colors.white,
      alignSelf: 'flex-start',
      fontFamily: Fonts.bold,
      fontSize: horizontalScale(18)
    },
    ozBuyContainer: {
      flexDirection: 'row',
      marginHorizontal: horizontalScale(22)
    },
    ozBuyTextContainer: {
      alignItems: 'flex-start'
      // justifyContent: 'center'
    },
    ozContainer: {
      flex: 1
    },
    ozDivider: {
      marginHorizontal: horizontalScale(20),
      paddingVertical: 8
      // borderWidth: StyleSheet.hairlineWidth,
      // borderColor: colors.lightGray
    },
    ozHeaderContainer: {
      // backgroundColor: colors.bgGolden,
      // borderTopEndRadius: moderateScale(12),
      // borderTopStartRadius: moderateScale(12),
      flexDirection: 'row'
      // alignItems: 'flex-start',
      // backgroundColor: 'red'
    },
    ozMainRow: {
      // paddingBottom: moderateScale(8),
      // paddingHorizontal: moderateScale(12),
      flexDirection: 'row',
      gap: 20
      // backgroundColor: colors.white,
      // borderRadius: moderateScale(4),
      // borderWidth: 1,
      // borderColor: colors.white
    },
    ozMainColumn: {
      paddingBottom: moderateScale(16),
      paddingHorizontal: moderateScale(20),
      // paddingVertical: moderateScale(10),
      // flexDirection: 'row',
      // gap: 20,
      // backgroundColor: colors.white,
      borderRadius: moderateScale(10),
      backgroundColor: colors.greenBg,
      borderWidth: 1,
      borderColor: colors.yellowBorder
    },
    waIconContainer: {
      marginRight: horizontalScale(8)
    },
    ozHeaderText: {
      marginBottom: verticalScale(10),
      color: colors.white,
      fontSize: moderateScale(15),
      fontFamily: fonts.semiBold,
      textAlign: 'left'
      // flex: 1
    },
    ozHighLowRow: {
      flexDirection: 'row',
      marginHorizontal: horizontalScale(18)
    },
    ozHighLowContainer: {
      marginTop: 5,
      flexDirection: 'row',
      // flex: 1,
      // flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'center'
    },
    ozHighLowValueText: {
      color: colors.white,
      fontSize: moderateScale(14),
      marginRight: horizontalScale(6),
      fontFamily: fonts.semiBold
    },
    ozHighText: {
      color: colors.rateGreen,
      fontSize: moderateScale(14),
      fontFamily: fonts.semiBold,
      marginRight: horizontalScale(5)
    },
    ozLowText: {
      color: colors.white,
      fontSize: moderateScale(17),
      fontFamily: fonts.semiBold,
      marginRight: horizontalScale(5)
    },
    ozMarginTop: { marginTop: verticalScale(8) },
    ozMiddleValueContainer: {
      // alignItems: 'center',
      // flex: 1,
      // justifyContent: 'center'
    },
    ozRateText: {
      color: colors.white,
      fontSize: moderateScale(17)
    },

    ozRateTextContainer: {
      paddingVertical: verticalScale(6)
    },
    ozRootContainer: {
      // borderWidth: 1,
      // borderColor: colors.yellowBorder,
      // backgroundColor: colors.greenBg,
      marginBottom: verticalScale(12)
    },
    ozRow: {
      flexDirection: 'row'
    },
    ozColumn: {
      flexDirection: 'column',
      flex: 0.4
    },
    sellBuyRate: {
      fontVariant: ['tabular-nums'],
      color: colors.white,
      fontFamily: Fonts.extraBold,
      fontSize: moderateScale(26, 0.6)
    },
    ozVerticalDivider: {
      width: 1,
      flex: 1,

      backgroundColor: colors.divider
    },
    ozVerticalDividerView: {
      flex: 0.2,
      alignItems: 'center'
      // marginHorizontal: horizontalScale(22),
    },
    ozEmptyDivider: {
      flex: 0.2,
      marginHorizontal: horizontalScale(12)
    },
    ozHorizontalDivider: {
      // borderWidth: 0.5,
      // marginTop: verticalScale(10)
      marginBottom: verticalScale(2)
      // borderColor: colors.white
    },
    ozFlex: {
      flexDirection: 'column'
    }
  });

export default styles;
