import { StyleSheet } from 'react-native';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';
import fonts from '@assets/fonts';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      // borderWidth: 1,
      borderColor: colors.flagBorder,
      justifyContent: 'space-evenly',
      marginHorizontal: horizontalScale(12),
      marginBottom: verticalScale(8),
      paddingVertical: verticalScale(12)
    },
    countryImage: { height: moderateScale(32), marginBottom: 6, width: moderateScale(32) },

    flagItemContainer: { alignItems: 'center', flex: 1, paddingHorizontal: horizontalScale(4) },
    time: {
      color: colors.white,
      fontSize: moderateScale(12, 0.6),
      fontVariant: ['tabular-nums'],
      fontFamily: fonts.regular,
      textAlign: 'center',
      width: '100%'
    }
  });

export default styles;
