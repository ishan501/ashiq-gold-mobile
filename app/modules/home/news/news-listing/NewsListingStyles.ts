import { StyleSheet } from 'react-native';
import Fonts from '@assets/fonts';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    flatList: {
      paddingHorizontal: horizontalScale(12)
    },
    footerIndicator: {
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: verticalScale(30)
    },
    itemContainer: {
      backgroundColor: colors.primary,
      borderColor: colors.white,
      borderRadius: moderateScale(6),
      borderWidth: 1,
      overflow: 'hidden',
      padding: moderateScale(12)
    },
    itemDate: {
      alignSelf: 'flex-end',
      color: colors.white,
      fontFamily: Fonts.regular,
      fontSize: moderateScale(13),
      textAlign: 'right'
    },
    itemDescription: {
      color: colors.white,
      fontFamily: Fonts.medium,
      fontSize: moderateScale(14)
    },
    itemSeparator: {
      marginVertical: verticalScale(10)
    },
    itemTitle: {
      color: colors.white,
      fontFamily: Fonts.semiBold,
      fontSize: moderateScale(15),
      marginBottom: verticalScale(4)
    },
    listContainer: { flexGrow: 1 },
    name: {
      color: colors.text,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(18),
      marginBottom: verticalScale(4)
    }
  });

export default styles;
