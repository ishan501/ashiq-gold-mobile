export type HeaderRateListing = {
  header_name: string;
  sell_rate: string;
  identifier: string;
};

export type RateAlertHookReturnType = {
  // set alert input
  rateInput: string;
  decreaseRate: () => void;
  increaseRate: () => void;
  onRateChange: (text: string) => void;

  // rate listing dropdown
  headerLiveRatesList: HeaderRateListing[];
  setLiveRateAlert: () => void;
  sellRate: string | undefined;
  dropdownValue: HeaderRateListing | undefined;
  onDropdownValueChange: (item: HeaderRateListing) => void;
};
