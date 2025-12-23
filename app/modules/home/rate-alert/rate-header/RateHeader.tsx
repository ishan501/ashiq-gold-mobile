import React from 'react';
import { Text, View, type TextStyle } from 'react-native';
import { Dropdown } from '@components/dropdown';
import { useTheme } from '@hooks';
import styleSheet from './RateHeaderStyles';

const RateHeader = (props) => {
  const { styles, colors } = useTheme(styleSheet);

  const {
    headerLiveRatesList,
    previousSellRate,
    isSellValueChanged,
    sellRate,
    dropdownValue,
    onDropdownValueChange
  } = props;
  const sellValueStyle = [
    styles.itemRate,
    isSellValueChanged && {
      color: sellRate > previousSellRate ? colors.darkGreen : colors.red
    }
  ] as TextStyle;

  return (
    <View style={styles.root}>
      <Text style={styles.metalText}>Select Metal</Text>
      <Dropdown
        containerStyle={styles.dropdown}
        data={headerLiveRatesList}
        value={dropdownValue}
        labelField={'header_name'}
        valueField="identifier"
        onChange={onDropdownValueChange}
      />
      <View style={styles.priceContainer}>
        <Text style={styles.currentPrice}>Current Price: </Text>
        <Text style={sellValueStyle}> {sellRate ?? 0}</Text>
      </View>
    </View>
  );
};

export default RateHeader;
