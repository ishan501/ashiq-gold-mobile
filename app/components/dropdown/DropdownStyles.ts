import { StyleSheet } from 'react-native';
import { Fonts } from '@assets';
import { moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    container: {
      overflow: 'hidden',
      alignItems: 'center',
      borderColor: colors.secondary,
      borderRadius: moderateScale(48, 0.6),
      borderWidth: 1.5,
      height: verticalScale(32),
      justifyContent: 'center',
      minWidth: moderateScale(80, 0.6),
      paddingHorizontal: moderateScale(15, 0.6)
    },
    itemContainer: {
      overflow: 'hidden',
      backgroundColor: colors.black
    },
    iconContainer: {
      overflow: 'hidden'
    },
    itemText: {
      color: colors.white,
      fontFamily: Fonts.medium,
      fontSize: moderateScale(14)
    },
    selectedText: {
      color: colors.white,
      fontFamily: Fonts.bold,
      fontSize: moderateScale(14),
      textAlign: 'center',
      textAlignVertical: 'center'
    }
  });

export default styles;
