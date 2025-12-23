import React from 'react';
import { Text, View } from 'react-native';
import { Strings } from '@constants';
import { useTheme } from '@hooks';
import stylesheet from './EmptyListStyles';

const EmptyList = () => {
  const { styles } = useTheme(stylesheet);

  return (
    <View style={styles.containerStyle}>
      <Text style={styles.text}>{Strings.Products.noDataFound}</Text>
    </View>
  );
};

export default EmptyList;
