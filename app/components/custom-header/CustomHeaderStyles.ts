import { StyleSheet } from 'react-native';
import { Fonts } from '@assets';
import { ApplicationStyles, horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    ...ApplicationStyles({ colors }),
    backButtonContainer: {
      left: horizontalScale(16),
      position: 'absolute',
      top: horizontalScale(8)
    },
    backButtonIcon: {
      left: -1
    },
    timeDateContainer: {
      top: 10
      // alignItems: 'center'
    },
    timeDateText: {
      // textAlign: 'left',
      fontFamily: Fonts.regular,
      fontSize: moderateScale(14),
      color: colors.calendarText
    },
    timeDateText2: {
      fontFamily: Fonts.semiBold,
      fontSize: moderateScale(12),
      textAlign: 'left',
      color: colors.yellowTexT
    },
    icon: {
      // tintColor: colors.white,
      height: moderateScale(22),
      width: moderateScale(22)
    },
    backButtonWrapper: {
      alignItems: 'center',
      backgroundColor: colors.white,
      borderRadius: moderateScale(15),
      height: moderateScale(30),
      bottom: -15,
      justifyContent: 'center',
      // marginRight: horizontalScale(-15),
      opacity: 0.4,
      width: moderateScale(30)
    },
    container: {
      backgroundColor: colors.primary,
      // backgroundColor: colors.black,
      // paddingTop: verticalScale(10),
      width: '100%'
    },
    image: {
      height: '100%',
      width: moderateScale(140)
    },
    centerImage: {
      // top: -10,
      height: '100%',
      width: horizontalScale(180)
    },
    smallImage: {
      // top: -10,
      height: '100%',
      width: moderateScale(80)
    },
    regularImage: {
      height: '100%',
      width: moderateScale(90)
    },
    smallImageContainer: {
      alignItems: 'center',
      height: '100%',
      justifyContent: 'center',
      marginLeft: 10
    },
    imageContainer: {
      alignItems: 'center',
      height: '100%',
      justifyContent: 'center'
    },
    logoCurrencyContainer: {
      height: '100%',
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    subContainerImage: {
      alignItems: 'center',
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    subContainer: {
      // alignItems: 'center',
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginHorizontal: horizontalScale(16)
    },
    textTitle: {
      color: colors.white,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(19),
      textAlign: 'center'
    },
    circle: {
      marginBottom: verticalScale(8),
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: moderateScale(18),
      backgroundColor: colors.secondary,
      height: moderateScale(36),
      width: moderateScale(36)
    }
  });

export default styles;
