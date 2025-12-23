import { StyleSheet } from 'react-native';
import Fonts from '@assets/fonts';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    bottomContainer: {
      marginBottom: verticalScale(16)
    },
    container: {
      flex: 1
    },
    firmName: {
      alignSelf: 'center',
      color: colors.secondary,
      fontFamily: Fonts.semiBold,
      fontSize: moderateScale(14)
    },
    itemSeparator: {
      backgroundColor: colors.more.separator,
      height: StyleSheet.hairlineWidth
    },
    listItemContainer: {
      height: verticalScale(60),
      justifyContent: 'center',
      paddingHorizontal: horizontalScale(2)
    },
    listItemIconContainer: {
      alignItems: 'center',
      backgroundColor: colors.secondary,
      borderRadius: moderateScale(6),
      height: moderateScale(32),
      justifyContent: 'center',
      marginRight: horizontalScale(12),
      width: moderateScale(32)
    },
    listItemName: {
      color: colors.white,
      flex: 1,
      fontFamily: Fonts.light,
      fontSize: moderateScale(17)
    },
    listItemRow: { alignItems: 'center', flexDirection: 'row' },
    poweredBy: {
      alignSelf: 'center',
      color: colors.white,
      fontFamily: Fonts.medium,
      fontSize: moderateScale(14)
    },
    scrollContainer: {
      flex: 1
    },
    versionText: {
      alignSelf: 'center',
      color: colors.white,
      fontFamily: Fonts.medium,
      fontSize: moderateScale(14),
      marginBottom: 4
    }
  });

export default styles;
