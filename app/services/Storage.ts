import { isEmpty } from 'lodash';
import { MMKV } from 'react-native-mmkv';
import { AppConst } from '@constants';
import type { Storage } from 'redux-persist';

export const storage = new MMKV({
  id: 'AlrnanGold-storage',
  encryptionKey: 'AlrnanGold'
});

if (AppConst.isDevelopment) {
  const { initializeMMKVFlipper } = require('react-native-mmkv-flipper-plugin');
  initializeMMKVFlipper({ default: storage });
}

/**
 * A type that can be stored in localStorage.
 * @typedef {boolean | string | number | object} StorageStringType
 */
export type StorageStringType = boolean | string | number | object;

export function getStorageString<T extends StorageStringType>(key: string, defaultValue: T): T {
  const value = storage.getString(key) ?? '';
  if (isEmpty(value)) {
    return defaultValue;
  } else if (typeof defaultValue === 'boolean') {
    return Boolean(value) as T;
  } else if (typeof defaultValue === 'string') {
    return String(value) as T;
  } else if (typeof defaultValue === 'number') {
    return Number(value) as T;
  }
  return JSON.parse(value);
}

export function setStorageString<T extends StorageStringType>(key: string, newValue: T): void {
  let value: string;
  if (
    typeof newValue === 'boolean' ||
    typeof newValue === 'string' ||
    typeof newValue === 'number'
  ) {
    value = newValue as string;
  } else {
    value = JSON.stringify(newValue);
  }
  storage.set(key, value);
}

export const reduxStorage: Storage = {
  setItem: (key: string, value: any) => {
    storage.set(key, value);
    return Promise.resolve(true);
  },
  getItem: (key: string) => {
    const value = storage.getString(key);
    return Promise.resolve(value);
  },
  removeItem: (key: string) => {
    storage.delete(key);
    return Promise.resolve();
  }
};
