import { StyleSheet } from 'react-native';
import { Fonts } from '@assets';
import { moderateScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    gradiantView: {
      alignItems: 'center',
      borderRadius: moderateScale(30),
      height: moderateScale(60),
      justifyContent: 'center',
      width: moderateScale(60)
    },
    name: {
      color: colors.white,
      fontFamily: Fonts.medium,
      fontSize: moderateScale(22)
    }
  });

export default styles;
