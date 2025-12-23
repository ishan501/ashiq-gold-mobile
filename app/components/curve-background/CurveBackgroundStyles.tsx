import { StyleSheet } from 'react-native';
import { verticalScale, width } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    childrenContainer: {
      alignItems: 'center',
      height: '100%',
      justifyContent: 'flex-end'
    },
    container: {
      height: verticalScale(110),
      width: width
    },
    imageStyle: {
      tintColor: colors.golden
    }
  });

export default styles;
