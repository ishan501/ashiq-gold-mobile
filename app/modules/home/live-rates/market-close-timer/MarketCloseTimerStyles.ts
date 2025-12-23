import { Dimensions, StyleSheet } from 'react-native';
import Fonts from '@assets/fonts';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    bannerContainer: {
      alignItems: 'center',
      alignSelf: 'center',
      height: '100%',
      justifyContent: 'center',
      width: Dimensions.get('window').width
    },
    bannerText: {
      alignSelf: 'center',
      color: colors.white,
      fontFamily: Fonts.semiBold,
      fontSize: moderateScale(14)
    },
    bottomContainer: {
      alignItems: 'center',
      borderColor: colors.golden,
      borderWidth: 1,
      borderBottomColor: colors.white,
      height: verticalScale(30),
      justifyContent: 'center',
      width: Dimensions.get('window').width
    },
    container: {
      borderColor: colors.white,
      borderWidth: 0.5,
      backgroundColor: colors.primary,
      flexDirection: 'row',
      width: '100%'
    },
    flex: {
      flex: 1
    },
    marketCloseText: {
      color: colors.white,
      fontFamily: Fonts.semiBold,
      fontSize: moderateScale(13),
      marginRight: moderateScale(12),
      textAlign: 'center',
      textAlignVertical: 'center'
    },
    bellIcon: {
      color: colors.white,
      marginRight: horizontalScale(4)
    },
    marketCloseView: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.red,
      justifyContent: 'center',
      paddingHorizontal: horizontalScale(12)
    },
    openingTimeText: {
      color: colors.white,
      fontFamily: Fonts.regular,
      fontSize: moderateScale(12),
      textAlign: 'center'
    }
  });

export default styles;
