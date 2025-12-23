import { StyleSheet } from 'react-native';
import { moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      height: verticalScale(70),
      marginBottom: -1.5,
      overflow: 'hidden'
    },
    selectedTab: {
      backgroundColor: colors.primary,
      borderTopLeftRadius: moderateScale(10),
      borderTopRightRadius: moderateScale(10)
    },
    tabItem: {
      alignItems: 'center',
      backgroundColor: colors.transparent,
      borderRadius: 0,
      flex: 1,
      justifyContent: 'center'
    }
  });

export default styles;
