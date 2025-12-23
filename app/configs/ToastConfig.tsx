import React from 'react';
import { BaseToast, type BaseToastProps, ErrorToast } from 'react-native-toast-message';
import { ApplicationStyles } from '@theme';
import { light } from '@theme/Colors';

export const ToastTypeEnum = {
  Success: 'success',
  Error: 'error',
  Info: 'info'
};

export const ToastConfig = {
  success: (props: BaseToastProps) => {
    const styles = ApplicationStyles({ colors: light });
    return (
      <BaseToast
        text1NumberOfLines={0}
        style={styles.successToastStyle}
        text1Style={styles.toastText1Style}
        {...props}
      />
    );
  },
  error: (props: BaseToastProps) => {
    const styles = ApplicationStyles({ colors: light });
    return (
      <ErrorToast
        {...props}
        style={styles.errorToastStyle}
        text1Style={styles.toastText1Style}
        text1NumberOfLines={0}
      />
    );
  },
  info: (props: BaseToastProps) => {
    const styles = ApplicationStyles({ colors: light });
    return (
      <BaseToast
        {...props}
        style={styles.infoToastStyle}
        text1Style={styles.toastText1Style}
        text1NumberOfLines={0}
      />
    );
  }
};
