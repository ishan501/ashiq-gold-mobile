import { StyleSheet } from 'react-native';
import { moderateScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      borderColor: colors.lightGray,
      borderRadius: 4,
      borderWidth: 1,
      flexDirection: 'row',
      height: 40,
      paddingHorizontal: 12
    },
    error: {
      color: colors.red,
      fontSize: moderateScale(12),
      marginTop: moderateScale(4)
    },
    flex: { flex: 1 },
    placeholder: {
      color: colors.gray,
      justifyContent: 'center'
    },
    titlePlaceHolderStyle: {
      color: colors.text,
      fontSize: moderateScale(14),
      marginTop: moderateScale(8)
    },
    value: {
      color: colors.black
    }
  });

export default styles;
