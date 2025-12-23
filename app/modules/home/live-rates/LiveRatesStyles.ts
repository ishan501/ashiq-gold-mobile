import { Dimensions, StyleSheet } from 'react-native';
import Fonts from '@assets/fonts';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    flex: { flex: 1 },
    container: {
      flex: 1,
      marginBottom: verticalScale(8),
      paddingHorizontal: horizontalScale(16)
    },
    contentContainer: {
      flex: 1,
      paddingHorizontal: horizontalScale(12),
      paddingBottom: verticalScale(12),
      paddingTop: verticalScale(22)
    },
    headerLiveRatesText: {
      alignSelf: 'center',
      color: colors.secondary,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(22),
      marginBottom: 4
    },
    liveRateHeader: { flexDirection: 'row', justifyContent: 'center' },
    liveRateHeaderMarketOpen: { justifyContent: 'space-between' },
    text: {
      color: colors.white,
      fontFamily: Fonts.regular
    },
    rootStyle: {
      flex: 1,
      backgroundColor: colors.black
    },
    bottomContainer: {
      backgroundColor: colors.primary,
      alignItems: 'center',
      borderColor: 'black',
      // borderWidth: 1,
      height: verticalScale(30),
      justifyContent: 'center'
      // marginHorizontal: 10,
      // marginBottom: 10
      // width: Dimensions.get('window').width
    },
    bannerContainer: {
      alignItems: 'center',
      alignSelf: 'center',
      height: '100%',
      justifyContent: 'center',
      paddingHorizontal: 10
      // width: Dimensions.get('window').width
    },
    news2Container: {
      backgroundColor: colors.yellowBorder,
      justifyContent: 'center',
      paddingHorizontal: horizontalScale(12)
    },
    news2Text: {
      fontSize: moderateScale(17),
      fontFamily: Fonts.secondaryBold
    },
    bannerText: {
      alignSelf: 'center',
      color: colors.white,
      fontFamily: Fonts.secondaryRegular,
      fontSize: moderateScale(15)
    }
  });

export default styles;
