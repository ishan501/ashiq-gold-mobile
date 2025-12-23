import { StyleSheet } from 'react-native';
import { moderateScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    error: {
      color: colors.red,
      fontSize: moderateScale(12),
      marginTop: moderateScale(4)
    },
    text: {
      backgroundColor: colors.white,
      borderColor: colors.gray,
      color: colors.black
    }
  });

export default styles;
