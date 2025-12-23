import React, { type ReactNode } from 'react';
import {
  StyleSheet,
  useWindowDimensions,
  type StyleProp,
  type ViewStyle,
  View
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '@hooks';
import stylesheet from './BackgroundViewStyles';
import images from '@assets/images';
import FastImage from 'react-native-fast-image';

type IBackgroundViewProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

const BackgroundView = ({ children, style }: IBackgroundViewProps) => {
  const { styles, colors } = useTheme(stylesheet);
  const { height } = useWindowDimensions();

  const gradiantViewStyle = StyleSheet.flatten([styles.gradiantView, { height: height }]);
  const subContainerStyle = StyleSheet.flatten([styles.subContainer, style]);
  return (
    <View style={styles.container}>
      <LinearGradient
        style={{ flex: 1 }}
        useAngle
        angle={0}
        colors={[colors.green2, colors.green2, colors.green1]}
      >
        <View style={gradiantViewStyle} />
        <View style={subContainerStyle}>{children}</View>
      </LinearGradient>
    </View>
  );
};

export default BackgroundView;
