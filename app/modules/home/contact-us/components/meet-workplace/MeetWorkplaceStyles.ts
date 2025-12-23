import { StyleSheet } from 'react-native';
import { Fonts } from '@assets';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    cardContainer: {
      marginBottom: verticalScale(15),
      marginTop: verticalScale(10)
    },
    contentStyle: {
      borderTopLeftRadius: 0,
      borderTopRightRadius: moderateScale(12),
      borderBottomEndRadius: moderateScale(12),
      borderBottomStartRadius: moderateScale(12)
    },
    icon: {
      minWidth: horizontalScale(22)
    },
    iconsRow: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: moderateScale(8),
      marginTop: verticalScale(10),
      width: '100%'
    },
    locationText: {
      color: colors.text,
      flex: 1,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(16)
    },
    mapPin: {
      color: colors.green,
      marginLeft: moderateScale(-12)
    },
    row: {
      flexDirection: 'row',
      marginTop: verticalScale(16)
    },
    subTitle: {
      color: colors.white,
      flexWrap: 'wrap',
      // flex: 1,
      fontFamily: Fonts.medium,
      fontSize: moderateScale(14)
    },
    text: {
      color: colors.white
    },
    title: {
      color: colors.text,
      fontFamily: Fonts.bold,
      fontSize: moderateScale(20),
      marginBottom: verticalScale(4)
    }
  });

export default styles;
