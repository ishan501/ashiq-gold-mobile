import React from 'react';
import { View } from 'react-native';
import { Dropdown as BaseDropdown } from 'react-native-element-dropdown';
import icons from '@assets/icons';
import { BaseIcon } from '@components/base-icon';
import { useTheme } from '@hooks';
import styleSheet from './DropdownStyles';
import { type DropdownPropsType } from './DropdownTypes';

const Dropdown = ({ data = [], value, onChange, ...props }: DropdownPropsType) => {
  const { styles, colors } = useTheme(styleSheet);

  return (
    <BaseDropdown
      style={[styles.container, props.containerStyle]}
      selectedTextStyle={[styles.selectedText, props.textStyle]}
      selectedTextProps={{
        adjustsFontSizeToFit: true,
        numberOfLines: 1
      }}
      maxHeight={300}
      itemTextStyle={styles.itemText}
      activeColor={colors.ozItem.mainBackground}
      itemContainerStyle={styles.itemContainer}
      renderRightIcon={() => (
        <View style={styles.iconContainer}>
          <BaseIcon name={icons.downArrow} size={14} color={colors.white} />
        </View>
      )}
      data={data}
      placeholder={undefined}
      value={value}
      onChange={onChange}
      {...props}
    />
  );
};

export default Dropdown;
