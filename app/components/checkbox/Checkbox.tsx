import { Checkbox, type ICheckboxProps, View } from 'native-base';
import React, { type ReactNode } from 'react';
import { Text, type ViewStyle } from 'react-native';
import { useTheme } from '../../hooks';
import stylesheet from './CheckboxStyles';

type IProps = {
  containerStyle: ViewStyle;
  children: ReactNode;
  label?: string;
};

const CheckboxComponent = ({
  children,
  value,
  label,
  containerStyle,
  ...rest
}: ICheckboxProps & IProps) => {
  const { colors } = useTheme(stylesheet);

  return (
    <View style={containerStyle}>
      <Checkbox
        shadow={0}
        size={'sm'}
        borderColor={colors.primary}
        borderWidth={1}
        _checked={{
          backgroundColor: colors.primary,
          borderColor: colors.transparent
        }}
        {...{ value, ...rest }}
      >
        {children ?? null}
        {!!label && <Text>{label}</Text>}
      </Checkbox>
    </View>
  );
};

export default CheckboxComponent;
