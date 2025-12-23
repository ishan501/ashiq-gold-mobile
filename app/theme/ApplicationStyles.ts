import { StyleSheet } from 'react-native';
import { verticalScale, moderateScale, horizontalScale, globalMetrics, width } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const applicationStyles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    absoluteCenter: {
      alignItems: 'center',
      bottom: 0,
      flex: 1,
      justifyContent: 'center',
      left: 0,
      position: 'absolute',
      right: 0,
      top: 0,
      zIndex: 9999999
    },
    bottomLine: {
      borderBottomColor: colors.golden,
      borderBottomWidth: horizontalScale(0.8)
    },
    buttonBorderStyle: {
      borderRadius: horizontalScale(5),
      borderStyle: 'solid',
      borderWidth: horizontalScale(2)
    },
    buttonBottomMargin: {
      marginBottom: globalMetrics.isAndroid ? verticalScale(35) : verticalScale(40)
    },
    buttonContainer: {
      flex: 0,
      zIndex: 0
    },
    buttonTopMargin: {
      marginTop: verticalScale(15)
    },
    centerAlign: {
      alignItems: 'center',
      justifyContent: 'center'
    },
    errorToastStyle: {
      borderLeftColor: colors.red,
      borderLeftWidth: horizontalScale(5),
      height: verticalScale(55),
      width: '90%'
    },
    flexColumn: {
      flexDirection: 'column'
    },
    flexRow: {
      flexDirection: 'row'
    },
    header: {
      alignSelf: 'center',
      color: colors.black,
      fontSize: moderateScale(20),
      fontWeight: 'bold',
      marginVertical: verticalScale(40)
    },
    infoToastStyle: {
      borderLeftColor: colors.lightBlue,
      borderLeftWidth: horizontalScale(5),
      height: verticalScale(55),
      width: '90%'
    },
    normalLine: {
      backgroundColor: colors.primary,
      height: horizontalScale(0.8),
      width: '100%'
    },
    screen: {
      flex: 1
    },
    spinnerButton: {
      borderRadius: globalMetrics.isAndroid ? horizontalScale(25) : horizontalScale(20),
      height: globalMetrics.isAndroid ? horizontalScale(50) : horizontalScale(40),
      width: width - horizontalScale(40)
    },
    successToastStyle: {
      borderColor: colors.rateGreen,
      borderLeftColor: colors.rateGreen,
      borderLeftWidth: horizontalScale(5),
      borderRightWidth: 2,
      borderBottomWidth: 2,
      borderTopWidth: 2,
      height: verticalScale(55),
      width: '90%'
    },
    textLabel: {
      fontSize: moderateScale(14)
    },
    toastText1Style: {
      color: colors.black,
      fontSize: moderateScale(12)
    },
    rootStyle: {
      flex: 1
    }
  });

export default applicationStyles;
