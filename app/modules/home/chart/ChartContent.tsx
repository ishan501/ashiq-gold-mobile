import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@hooks';
import useChart from './useChart';
import styleSheet from './ChartStyles';

const ChartContent = () => {
  const { styles } = useTheme(styleSheet);
  const { chartInput, onChartChange } = useChart();

  return (
    <View style={styles.contentContainer}>
      <Text>Chart Content Placeholder</Text>
      {/* Add chart UI here */}
    </View>
  );
};

export default ChartContent;
