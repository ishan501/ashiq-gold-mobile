import React from 'react';
import { Text, View } from 'react-native';
import { Avatar } from '@components/avatar';
import { useTheme } from '@hooks';
import styleSheet from './ProfileStyles';

export const Profile = () => {
  const { styles } = useTheme(styleSheet);
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Avatar name="" />
        <View style={styles.userDetailContainer}>
          <Text style={styles.nameText}>Hi, Guest</Text>
        </View>
      </View>
    </View>
  );
};
