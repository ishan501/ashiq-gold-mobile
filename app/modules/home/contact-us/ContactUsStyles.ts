import { StyleSheet } from 'react-native';
import { horizontalScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    rootBgContainer: {
      flex: 1,
      backgroundColor: colors.primary
    },
    container: {
      marginBottom: verticalScale(8),
      paddingHorizontal: horizontalScale(12)
    },
    text: {
      color: colors.white
    }
  });

export default styles;
