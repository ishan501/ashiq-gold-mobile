import React, { type ReactNode } from 'react';
import { ScrollView, Text, type StyleProp, type ViewStyle, View } from 'react-native';
import { useTheme } from '@hooks';
import styleSheet from './ContentStyles';

type IContent = {
  children: ReactNode;
  title?: string;
  subTitle?: string;
  isView?: boolean;
  style?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
};

const Content = ({
  isView = false,
  containerStyle,
  children,
  title,
  subTitle,
  style
}: IContent) => {
  const { styles } = useTheme(styleSheet);
  return isView ? (
    <View style={[styles.container, style]}>
      {!!title && <Text style={styles.title}>{title}</Text>}
      {!!subTitle && <Text style={styles.subTitle}>{subTitle}</Text>}
      {children}
    </View>
  ) : (
    <ScrollView
      bounces={false}
      showsVerticalScrollIndicator={false}
      bouncesZoom={false}
      style={[styles.container, style]}
      contentContainerStyle={[styles.contentContainer, containerStyle]}
    >
      {!!title && <Text style={styles.title}>{title}</Text>}
      {!!subTitle && <Text style={styles.subTitle}>{subTitle}</Text>}
      {children}
    </ScrollView>
  );
};

export default Content;
