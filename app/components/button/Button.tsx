import { Button as BaseButton, View, type IButtonProps } from 'native-base';
import React from 'react';
import fonts from '@assets/fonts';
import { useTheme } from '@hooks';
import { moderateScale } from '@theme';
import stylesheet from './ButtonStyles';
import type { ViewStyle } from 'react-native';

type IProps = {
  errorText?: string;
  containerStyle?: ViewStyle;
  label: string;
  fontSize?: number;
};

const Button = ({
  variant,
  fontSize,
  label,
  containerStyle = {},
  ...extraProps
}: IButtonProps & IProps) => {
  const { styles, colors } = useTheme(stylesheet);

  const backgroundColor = variant === 'ghost' ? colors.transparent : colors.secondary;
  return (
    <View style={containerStyle}>
      <BaseButton
        style={[styles.container, { opacity: extraProps?.disabled ? 0.5 : 1 }]}
        _text={{
          color: variant === 'ghost' ? colors.secondary : colors.black,
          fontSize: fontSize ?? moderateScale(16),
          fontWeight: variant === 'ghost' ? 'normal' : 'bold',
          fontFamily: fonts.semiBold
        }}
        _pressed={{ opacity: 0.7 }}
        {...{ backgroundColor, ...extraProps }}
      >
        {label}
      </BaseButton>
    </View>
  );
};

export default Button;
