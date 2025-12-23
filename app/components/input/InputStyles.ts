import { StyleSheet } from 'react-native';
import { moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    error: {
      color: colors.red,
      fontSize: moderateScale(12),
      marginTop: moderateScale(4)
    },
    multiInput: {
      height: verticalScale(80)
    },
    text: {
      backgroundColor: colors.white,
      borderColor: colors.gray,
      color: colors.black,
      height: 40
    },
    titlePlaceHolderStyle: {
      color: colors.text,
      fontSize: moderateScale(14),
      marginBottom: moderateScale(8)
    }
  });

export default styles;
