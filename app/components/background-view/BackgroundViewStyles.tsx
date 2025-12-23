import { StyleSheet } from 'react-native';
import { moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    container: {
      color: colors.black,
      flex: 1
    },
    gradiantView: {
      borderBottomEndRadius: moderateScale(40),
      borderBottomStartRadius: moderateScale(40),
      position: 'absolute',
      width: '100%'
    },
    subContainer: {
      flex: 1,
      paddingTop: verticalScale(12)
    }
  });

export default styles;
