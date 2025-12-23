import { Input, InputGroup, type IInputProps, View } from 'native-base';
import React from 'react';
import { Text, type ViewStyle } from 'react-native';
import { useTheme } from '@hooks';
import stylesheet from './InputStyles';

type IProps = {
  errorText?: string;
  containerStyle?: ViewStyle;
  inputRef?: React.MutableRefObject<any>;
  value: string;
  titlePlaceHolder?: string;
};

const InputComponent = ({
  value,
  inputRef,
  containerStyle,
  size,
  variant,
  errorText,
  multiline,
  titlePlaceHolder,
  ...extraProps
}: IInputProps & IProps) => {
  const { styles, colors } = useTheme(stylesheet);

  return (
    <View style={containerStyle}>
      {!!titlePlaceHolder && <Text style={styles.titlePlaceHolderStyle}>{titlePlaceHolder}</Text>}
      <InputGroup width="full">
        {/* {leadingAddon && [undefined, 'outline', 'rounded'].includes(variant) && (
        <InputLeftAddon _text={{ fontSize: fontSize }} children={leadingAddon} />
      )} */}
        <Input
          ref={inputRef}
          variant={variant || 'outline'}
          width="full"
          size={size || 'md'}
          underlineColorAndroid="transparent"
          value={value}
          borderColor={colors.lightGray}
          numberOfLines={multiline ? 4 : 1}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          style={[styles.text, multiline && styles.multiInput]}
          _focus={{
            borderColor: colors.primary
          }}
          {...extraProps}
        />
      </InputGroup>
      {!!errorText && value?.length > 0 && <Text style={styles.error}>{errorText}</Text>}
    </View>
  );
};

export default InputComponent;
