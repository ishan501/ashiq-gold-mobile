import { StyleSheet } from 'react-native';
import { Fonts } from '@assets';
import { moderateScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    containerStyle: {
      alignItems: 'center',
      height: '100%',
      justifyContent: 'center'
    },
    text: {
      alignSelf: 'center',
      color: colors.white,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(20)
    }
  });

export default styles;
