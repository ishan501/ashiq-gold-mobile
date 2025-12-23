import type { ViewStyle } from 'react-native';

export type DropdownPropsType = {
  data: any[];
  value?: any;
  onChange: (item: any) => void;
  labelField: string;
  valueField: string;
  containerStyle: ViewStyle;
};
