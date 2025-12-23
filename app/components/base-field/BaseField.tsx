import { isEmpty } from 'lodash';
import { type IInputProps, View } from 'native-base';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, type TextStyle, type ViewStyle } from 'react-native';
import Icons from 'react-native-vector-icons/FontAwesome';
import { useTheme } from '@hooks';
import stylesheet from './BaseFieldStyles';

type IProps = {
  errorText?: string;
  containerStyle?: ViewStyle;
  inputRef?: React.MutableRefObject<any>;
  value: string;
  placeholder?: string;
  onPress?: () => void;
  rightIcon?: string;
  rightIconSize?: number;
  titlePlaceHolder?: string;
};

//TODO: change proper textfield color,height, text and placeholder color
const BaseField = ({
  value,
  placeholder = '',
  containerStyle,
  onPress,
  rightIcon,
  rightIconSize = 20,
  errorText,
  titlePlaceHolder
}: IInputProps & IProps) => {
  const { styles, colors } = useTheme(stylesheet);
  const textStyle = StyleSheet.flatten([styles.placeholder, value && styles.value]);
  return (
    <View>
      {!!titlePlaceHolder && <Text style={styles.titlePlaceHolderStyle}>{titlePlaceHolder}</Text>}
      <TouchableOpacity {...{ onPress }} style={[styles.container, containerStyle]}>
        <Text style={textStyle as TextStyle}>{isEmpty(value) ? placeholder : value}</Text>
        <View style={styles.flex} />
        {!!rightIcon && <Icons color={colors.black} size={rightIconSize} name={rightIcon} />}
        {!!errorText && value?.length > 0 && <Text style={styles.error}>{errorText}</Text>}
      </TouchableOpacity>
    </View>
  );
};

export default BaseField;
