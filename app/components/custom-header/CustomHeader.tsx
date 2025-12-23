import moment from 'moment';
import React from 'react';
import { StyleSheet, View, Text, Image, Pressable } from 'react-native';
import Icons from 'react-native-vector-icons/FontAwesome5';
import icons from '@assets/icons';
import images from '@assets/images';
import { useHeaderHeight, useStatusBarHeight, useTheme } from '@hooks';
import { moderateScale, verticalScale } from '@theme';
import { navigationRef } from '@utils/NavigatorUtil';
import { CurrencyDropdown } from '../../modules/home/live-rates/currency-dropdown';
import styleSheet from './CustomHeaderStyles';
import { defaultProps, type CustomHeaderPropsType } from './CustomHeaderTypes';
import { LinkingType, openUrl, rawNumber } from '@utils';
import { AppConst } from '@constants';

export default function CustomHeader({
  title,
  titleStyle,
  showBack = false,
  isDropdown = false,
  isCenter = false
}: CustomHeaderPropsType): React.ReactElement {
  const { styles, colors } = useTheme(styleSheet);
  const statusBarHeight: number = useStatusBarHeight();
  const headerHeight: number = useHeaderHeight();

  const currentDate = moment();
  const formattedDate = currentDate.format('DD MMM YYYY');
  const currentTime = currentDate.format('hh:mm A');
  const currentDay = currentDate.format('dddd').toUpperCase();

  return (
    <View
      style={StyleSheet.flatten([
        // isBottomLine && styles.bottomLine,
        { height: headerHeight + verticalScale(isCenter ? 100 : 20) },
        styles.container,
        {
          backgroundColor: colors.transparent
        },
        isCenter && { paddingTop: verticalScale(10) },
        !isCenter && { marginBottom: verticalScale(10) }
      ])}
    >
      <View pointerEvents="none" style={{ height: statusBarHeight }} />
      <View style={styles.subContainer}>
        {showBack && (
          <Pressable
            hitSlop={{
              bottom: 30,
              top: 30,
              left: 30,
              right: 30
            }}
            style={styles.backButtonWrapper}
            onPress={() => {
              navigationRef.goBack();
            }}
          >
            <Icons
              style={styles.backButtonIcon}
              name="chevron-left"
              color={colors.black}
              size={moderateScale(18)}
            />
          </Pressable>
        )}
        {isCenter && (
          <View style={styles.timeDateContainer}>
            <View style={styles.circle}>
              <Image resizeMode="contain" source={icons.calendar} style={styles.icon} />
            </View>
            <Text style={styles.timeDateText2}>{`${currentTime}`}</Text>
            <Text style={styles.timeDateText2}>{`${formattedDate}`}</Text>
          </View>
        )}
        <View style={[styles.logoCurrencyContainer, !isCenter && { flex: 1 }]}>
          <View style={showBack ? styles.smallImageContainer : styles.imageContainer}>
            <Image
              resizeMode="contain"
              source={images.headerLogo}
              style={
                showBack ? styles.smallImage : isCenter ? styles.centerImage : styles.regularImage
              }
            />
          </View>
          {!!title && (
            <Text style={StyleSheet.flatten([styles.textTitle, titleStyle])}>{title}</Text>
          )}
          {/* {!!isDropdown && <CurrencyDropdown />} */}
        </View>
        {isCenter && (
          <View style={[styles.timeDateContainer]}>
            <Pressable
              onPress={() => {
                openUrl(rawNumber(AppConst.WHATSAPP_NO), LinkingType.WHATSAPP);
              }}
              style={[styles.circle, { alignSelf: 'flex-end' }]}
            >
              <Image resizeMode="contain" source={icons.whatsapp2} style={styles.icon} />
            </Pressable>
            <Text
              style={[styles.timeDateText2, { color: colors.transparent }]}
            >{`${currentTime}`}</Text>
            <Text
              style={[styles.timeDateText2, { color: colors.transparent }]}
            >{`${formattedDate}`}</Text>
            {/* <Text style={styles.timeDateText}>{`${currentDay}`}</Text> */}
          </View>
        )}
        {/* {isCenter && (
          <View style={styles.timeDateContainer}>{!!isDropdown && <CurrencyDropdown />}</View>
        )} */}
      </View>
    </View>
  );
}

CustomHeader.defaultProps = defaultProps;
