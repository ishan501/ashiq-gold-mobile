import {
  values as lodashValues,
  compact,
  isArray,
  isEmpty,
  isNil,
  isNull,
  isObject,
  transform
} from 'lodash';
import VersionCheck from 'react-native-version-check';
import type { FormikErrors, FormikValues } from 'formik';

function cleanArray(o: any) {
  return isArray(o) ? compact(o) : o;
}

export function cleanUndefOrNull(o: Record<string, any>) {
  return transform(o, (r, v, k) => {
    let isObjectBool: boolean = isObject(v);
    let val = isObjectBool ? cleanArray(cleanUndefOrNull(v)) : v;
    let keep = isObjectBool ? !isEmpty(val) : Boolean(val);

    if (keep) {
      // @ts-ignore
      r[k] = val;
    }
  });
}

function isNullOrWhiteSpace(value: string | null): boolean {
  try {
    if (value === null || value === 'undefined') {
      return true;
    }
    return value.toString().replace(/\s/g, '').length < 1;
  } catch (e) {
    return false;
  }
}

function formatNumber(input: number, formatTemplate: string): string {
  const count = formatTemplate.length;
  const stringValue = input.toString();
  if (count <= stringValue.length) {
    return stringValue;
  }

  let remainingCount = count - stringValue.length;
  remainingCount += 1; //Array must have an extra entry
  return new Array(remainingCount).join('0') + stringValue;
}

export function formatString(format: string, args: Record<string, any>): string {
  return format.replace(/{(\w+(:\w*)?)}/g, function (match, x) {
    //0
    const s = match.split(':');
    if (s.length > 1) {
      x = s[0].replace('{', '');
      match = s[1].replace('}', ''); //U
    }

    let arg = args[x];
    if (arg === null || arg === undefined || match.match(/{\d+}/)) {
      return arg;
    }
    if ((typeof arg === 'number' || !isNaN(arg)) && !isNaN(+match) && !isNullOrWhiteSpace(arg)) {
      return formatNumber(arg, match);
    }
    return typeof arg !== 'undefined' && arg !== null ? arg : '';
  });
}

export function isRemainingToFillForm(
  values: FormikValues,
  errors: FormikErrors<FormikValues>,
  checkValues: string[] | null = null
): boolean {
  const isError: boolean = !isEmpty(errors);

  let isNoValue: boolean = false;
  if (checkValues === null) {
    isNoValue = lodashValues(values).some((val: string | boolean) => {
      if (typeof val === 'boolean') return !val;
      return val?.trim().length === 0;
    });
  } else {
    isNoValue =
      checkValues.length === 0
        ? false
        : checkValues.every((val: string) => {
            return val?.trim().length === 0;
          });
  }

  return isNoValue || isError;
}

/**
 * Checks if the value is present.
 */
export function isPresentValue(value: any): boolean {
  return (
    !isNaN(value) &&
    !isNil(value) &&
    !isNull(value) &&
    (typeof value === 'number' || !isEmpty(value))
  );
}

/**
 * Get initial characters from each word
 * @returns maximum total 2 characters from name
 */
export const getInitialChar = (name: string): string => {
  const matches = name?.match(/\b(\w)/g);
  return matches?.join('').slice(0, 2) ?? '';
};

export const getCurrentVersion = () => {
  return VersionCheck?.getCurrentVersion?.() ?? '';
};

export const rawNumber = (str: string): string => {
  return str.replace(/\s+/g, '');
};

export function buildContactedString(items) {
  if (!Array.isArray(items)) return '';
  const subjects = items
    .slice(0, 3) // take at most first 3
    .map((x) => x && x.subject) // pick subject
    .filter((s) => typeof s === 'string' && s.trim().length > 0);

  if (subjects.length === 0) return '';
  return subjects.join(' • ');
}
