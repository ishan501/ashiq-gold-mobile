import React, { type ReactNode } from 'react';
import { ImageBackground, View } from 'react-native';
import images from '@assets/images';
import { useTheme } from '@hooks';
import stylesheet from './CurveBackgroundStyles';

type CurveBackgroundProps = { children: ReactNode };

const CurveBackground = ({ children }: CurveBackgroundProps) => {
  const { styles } = useTheme(stylesheet);
  return (
    <ImageBackground
      source={images.curve}
      resizeMode="stretch"
      imageStyle={styles.imageStyle}
      style={styles.container}
    >
      <View style={styles.childrenContainer}>{children}</View>
    </ImageBackground>
  );
};

export default CurveBackground;
