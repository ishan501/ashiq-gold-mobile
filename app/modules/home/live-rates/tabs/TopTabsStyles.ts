import { StyleSheet } from 'react-native';
import { Fonts } from '@assets';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    icon: {
      minWidth: horizontalScale(22)
    },
    callIcon: {
      alignItems: 'center',
      borderColor: colors.white,
      borderRadius: moderateScale(6),
      borderWidth: 1,
      height: moderateScale(36),
      justifyContent: 'center',
      width: moderateScale(36)
    },
    whatsappIcon: {
      borderColor: colors.lightGreen,
      backgroundColor: colors.lightGreen
    },
    container: {
      gap: horizontalScale(12),
      height: moderateScale(36),
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: verticalScale(18),
      overflow: 'hidden'
    },
    selectedTab: {
      borderColor: colors.black,
      borderWidth: 1
      // backgroundColor: colors.transparent
      // borderRadius: moderateScale(6)
    },
    selectedTabText: {
      color: colors.black,
      fontFamily: Fonts.bold,
      fontSize: moderateScale(14)
    },
    spacing: {
      marginHorizontal: horizontalScale(8)
    },
    tabItem: {
      borderRadius: moderateScale(6),
      alignItems: 'center',
      backgroundColor: colors.secondary,
      flex: 1,
      fontFamily: Fonts.secondaryBold,
      justifyContent: 'center'
    },
    tabText: {
      color: colors.black,
      fontFamily: Fonts.bold,
      fontSize: moderateScale(14)
    },
    whatsAppImage: {
      height: moderateScale(30),
      width: moderateScale(30)
    }
  });

export default styles;
