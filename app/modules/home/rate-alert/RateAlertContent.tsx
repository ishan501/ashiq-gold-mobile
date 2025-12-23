import React from 'react';
import { RateHeader } from './rate-header';
import { SetAlert } from './set-alert';
import useRateAlert from './useRateAlert';

const RateAlertContent = () => {
  const {
    rateInput,
    onRateChange,
    increaseRate,
    decreaseRate,
    setLiveRateAlert,
    sellRate,
    headerLiveRatesList,
    dropdownValue,
    onDropdownValueChange,
    isSellValueChanged,
    previousSellRate
  } = useRateAlert(true);

  return (
    <>
      <RateHeader
        {...{
          isSellValueChanged,
          previousSellRate,
          headerLiveRatesList,
          sellRate,
          dropdownValue,
          onDropdownValueChange
        }}
      />
      <SetAlert {...{ rateInput, onRateChange, increaseRate, decreaseRate, setLiveRateAlert }} />
    </>
  );
};

export default RateAlertContent;
