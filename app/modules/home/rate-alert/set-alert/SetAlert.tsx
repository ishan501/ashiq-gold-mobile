import React from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import Icons from 'react-native-vector-icons/FontAwesome5';
import { Button } from '@components/button';
import { useTheme } from '@hooks';

import { moderateScale } from '@theme';
import styleSheet from './SetAlertStyles';

const SetAlert = (props) => {
  const { styles, colors } = useTheme(styleSheet);

  const { rateInput, onRateChange, increaseRate, decreaseRate, setLiveRateAlert } = props;

  return (
    <View style={styles.root}>
      <Text style={styles.metalText}>Set Rate Alert</Text>
      <View style={styles.rowContainer}>
        <Pressable
          hitSlop={{
            left: 30,
            top: 30,
            bottom: 30
          }}
          onPress={decreaseRate}
        >
          <Icons name="minus" color={'white'} size={moderateScale(17)} />
        </Pressable>
        <View style={styles.inputContainer}>
          <TextInput
            keyboardType="decimal-pad"
            value={rateInput}
            role="math"
            style={styles.input}
            onChangeText={onRateChange}
          />
        </View>
        <Pressable
          hitSlop={{
            right: 30,
            top: 30,
            bottom: 30
          }}
          onPress={increaseRate}
        >
          <Icons name="plus" color={'white'} size={moderateScale(16)} />
        </Pressable>
      </View>
      <Button
        disabled={Number(rateInput ?? 0) === 0}
        label="Set Alert"
        variant={'solid'}
        color={colors.secondary}
        style={styles.submit}
        onPress={setLiveRateAlert}
      />
    </View>
  );
};

export default React.memo(SetAlert);
