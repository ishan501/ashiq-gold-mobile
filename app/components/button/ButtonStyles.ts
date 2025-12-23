import { StyleSheet } from 'react-native';
import { moderateScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    container: {
      borderRadius: moderateScale(6)
    },
    label: {
      color: colors.white
    }
  });

export default styles;
