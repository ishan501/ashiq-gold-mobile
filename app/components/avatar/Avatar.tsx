import { isEmpty } from 'lodash';
import React, { useMemo } from 'react';
import { Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icons from 'react-native-vector-icons/FontAwesome5';
import { useTheme } from '@hooks';
import { moderateScale } from '@theme';
import { getInitialChar } from '@utils/CommonUtils';
import stylesheet from './AvatarStyles';

type IAvatarProps = {
  name?: string;
};

const Avatar = ({ name }: IAvatarProps) => {
  const { styles, colors } = useTheme(stylesheet);

  const avatarName: string = useMemo(() => {
    return getInitialChar(name ?? '')?.toUpperCase?.();
  }, [name]);

  return (
    <LinearGradient colors={[colors.darkGray, colors.lightGray]} style={styles.gradiantView}>
      {!isEmpty(avatarName) ? (
        <Text style={styles.name}>{avatarName}</Text>
      ) : (
        <Icons name="user" color={colors.white} size={moderateScale(32)} />
      )}
    </LinearGradient>
  );
};

export default Avatar;
