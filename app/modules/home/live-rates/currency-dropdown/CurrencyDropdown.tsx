import React from 'react';
import { Dropdown } from '@components/dropdown';
import { Colors, moderateScale, verticalScale } from '@theme';
import useCurrency from './useCurrency';

const CurrencyDropdown = () => {
  const { currencyList, value, onChange } = useCurrency();
  return (
    <>
      {currencyList && currencyList.length > 0 ? (
        <Dropdown
          containerStyle={{
            borderWidth: 1,
            backgroundColor: Colors.light.primary,
            borderColor: Colors.light.white,
            borderRadius: moderateScale(6, 0.6),
            height: verticalScale(40)
          }}
          textStyle={{
            fontSize: moderateScale(14)
          }}
          data={currencyList}
          value={value}
          labelField="symbol"
          valueField="symbol"
          onChange={onChange}
        />
      ) : null}
    </>
  );
};

export default CurrencyDropdown;
