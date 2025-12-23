import { StyleSheet } from 'react-native';
import { Fonts } from '@assets';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.primary,
      flex: 1,
      overflow: 'hidden'
    },
    contentContainer: {
      paddingHorizontal: horizontalScale(30),
      paddingVertical: verticalScale(16)
    },
    margin: {
      marginBottom: verticalScale(8)
    },
    subTitle: {
      color: colors.text,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(14)
    },
    title: {
      color: colors.text,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(22),
      marginBottom: 2
    }
  });

export default styles;
