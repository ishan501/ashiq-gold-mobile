import { StyleSheet } from 'react-native';
import { Fonts } from '@assets';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    cardContainer: {
      alignItems: 'center',
      backgroundColor: colors.ozItem.mainBackground,
      borderRadius: moderateScale(16),
      flexDirection: 'row',
      marginTop: verticalScale(10),
      paddingHorizontal: horizontalScale(8),
      paddingVertical: verticalScale(18)
    },
    column: {
      alignItems: 'flex-end',
      flexDirection: 'column',
      flex: 1
    },
    contentStyle: {
      borderTopRightRadius: 0,
      borderTopLeftRadius: moderateScale(12),
      borderBottomEndRadius: moderateScale(12),
      borderBottomStartRadius: moderateScale(12)
    },
    divider: {
      backgroundColor: colors.white,
      height: '90%',
      marginLeft: horizontalScale(12),
      marginRight: 6,
      width: 1
    },
    footerIconContainer: {
      flexDirection: 'row',
      gap: horizontalScale(24),
      justifyContent: 'center',
      marginBottom: verticalScale(20),
      marginTop: verticalScale(50)
    },
    footerText: {
      alignSelf: 'center',
      color: colors.text,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(16)
    },
    icon: {
      marginLeft: horizontalScale(8)
    },
    row: {
      flexDirection: 'row',
      marginTop: verticalScale(16)
    },
    socialIcons: { height: moderateScale(28), width: moderateScale(28) },
    spacing: { marginTop: verticalScale(30) },
    subTitle: {
      paddingLeft: 6,
      color: colors.secondary,
      fontFamily: Fonts.medium,
      fontSize: moderateScale(14)
    },
    title: {
      color: colors.text,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(14)
    },
    whatsapp: {
      height: moderateScale(30),
      marginLeft: horizontalScale(8),
      width: moderateScale(30)
    }
  });

export default styles;
