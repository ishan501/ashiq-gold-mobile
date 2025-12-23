import { StyleSheet } from 'react-native';
import Fonts from '@assets/fonts';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    flexRow: {
      alignItems: 'center',
      flexDirection: 'row'
    },
    header: {
      color: colors.text,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(18),
      marginLeft: 4
    },
    image: {
      backgroundColor: colors.white,
      height: '100%',
      width: verticalScale(110)
    },
    itemContainer: {
      borderWidth: 1,
      borderColor: colors.white,
      borderRadius: moderateScale(10),
      backgroundColor: colors.primary,
      flexDirection: 'row',
      overflow: 'hidden'
    },
    itemSubContainer: { flex: 1, paddingLeft: horizontalScale(8) },
    itemLabelText: {
      color: colors.white,
      fontFamily: Fonts.semiBold,
      fontSize: moderateScale(14),
      marginVertical: verticalScale(6),
      width: horizontalScale(80)
    },
    itemPadding: {
      padding: moderateScale(4)
    },
    itemQualitiesContainer: { flex: 1, justifyContent: 'space-between' },
    itemSeparator: {
      marginVertical: verticalScale(12)
    },
    itemValueText: {
      color: colors.white,
      fontFamily: Fonts.regular,
      fontSize: moderateScale(14)
    },
    listContainer: { flexGrow: 1 },
    name: {
      textAlign: 'center',
      width: '100%',
      color: colors.white,
      fontFamily: Fonts.bold,
      fontSize: moderateScale(16),
      marginBottom: verticalScale(4)
    },
    valueItemRow: {
      flexDirection: 'row',
      justifyContent: 'space-between'
    }
  });

export default styles;
