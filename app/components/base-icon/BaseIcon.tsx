import React from 'react';
import { Image, StyleSheet, type ViewStyle } from 'react-native';
import { useTheme } from '@hooks';
import { moderateScale } from '@theme';
import stylesheet from './BaseIconStyles';

type IProps = {
  name: number;
  color?: string;
  size?: number;
  style?: ViewStyle;
};

const BaseIcon = ({ name, color, size, style }: IProps) => {
  const { styles, colors } = useTheme(stylesheet);
  const iconStyle: any = StyleSheet.flatten([
    styles.icon,
    color && { tintColor: color ?? colors.white },
    size && { height: moderateScale(size), width: moderateScale(size) },
    style
  ]);
  return <Image resizeMode="contain" style={iconStyle} source={name} />;
};

export default BaseIcon;
