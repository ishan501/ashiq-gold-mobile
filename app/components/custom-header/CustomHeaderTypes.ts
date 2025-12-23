import { type TextStyle } from 'react-native';

export type CustomHeaderPropsType = Partial<{
  title: string;
  titleStyle: TextStyle;
  isCenter?: boolean;
  showBack?: boolean;
}>;

export const defaultProps = {
  isBottomLine: true
};
