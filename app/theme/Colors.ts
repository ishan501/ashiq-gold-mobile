/**
 * A collection of colors used in the theme.
 * @type {Object}
 */
const themeColors = {
  primary: '#2A2024',
  secondaryGreen: '#3E3237',
  gradiant1: '#232323',
  gradiant2: '#19191B',
  green1: '#534349',
  green2: '#534349',
  secondary: '#F0B639',
  secondaryBg: '#262626CC',
  darkGolden: '#0e44b0',
  golden: '#C2A265',
  bgTable: '#221B08',
  bgGrey: '#424242',
  bgBlack: '#1E1E1E',
  gradiantBlue2: '#185aae',
  lightBlue: '#e7f4fd',
  splashBlue: '#0e44b0',
  darkBlue: '#212121',
  dropdownBg: '#2F2F2F',
  blue: '#2258bc',
  green: '#90EE90',
  text: '#ffffff',
  lightGreen: '#25D366',
  cardBlue: '#101F4A',
  primaryTransparent: '#006400',
  blackTransparent: '#7B7B7B8C',
  golden2: '#e6c956',
  gray: '#7B7B7B',
  error: '#E53E3E',
  pink: '#BA25EB',
  orange: '#F39C3C',
  red: '#e74c3c',
  lightGray: '#ced4da',
  darkGray: '#6c757d',
  skyBlue: '#87cefa',
  transparent: 'transparent',
  darkGreen: '#2f912f',
  redNeon: '#991515',
  secondaryGradiant: '#c1a577',
  bgGolden: '#997c4a',
  textBase: '#e1c889',
  tabTextGolden: '#bf955c',
  tabTextSilver: '#cfcfcf',
  textGolden: '#e4bf66',
  rateGreen: '#2ecc71',
  rateRed: '#e74c3c',
  tabBlack: '#443C2A',
  tabBackground: '#195e63',
  tableRowBackground: '#262626',
  more: {
    companyTitle: '#b37e42',
    separator: '#ffffff'
  },
  ozItem: {
    divider: '#848484',
    cellBorder: '#C8A472',
    border: '#4D4D4D',
    ozHighCellBg: '#2AC914',
    ozLowCellBg: '#FF2A19',
    mainBackground: '#262626',
    cellBackground: '#C8A4724D',
    bidBackground: '#FFF3D2',
    goldSilverBg: '#C29F6E',
    rootBg: '#262626'
  },
  listMetalColor: '#F2BD1B',
  inactiveIcon: '#404040',
  divider: '#C2A265',
  liveRate: {
    cellBorder: '#393939',
    headerBg: '#F0C877',
    headerCell: '#FFF3D2',
    headerText: '#252116',
    tableBg: '#262626',
    tableBorder: '#FFF16B4D',
    tableMetalText: '#F0C777',
    tableRowDivider: '#353535'
  },
  flagBorder: '#393939',
  calendarText: '#F0C777',
  greenBg: '#3E3237',
  yellowBorder: '#D79F36',
  yellowTexT: '#FACE6E',
  yellow1: '#D79E35',
  yellow2: '#FACE6E'
};

/**
 * A collection of common colors used in the theme.
 * @type {Object}
 */
const commonColors = {
  white: '#FFFFFF',
  black: '#000000',
  transparentBlack: '#00000000',
  transparentWhite: '#FFFFFF00'
};

/**
 * A light theme object.
 * @returns {ThemeColors}
 */
export const light = {
  ...themeColors,
  black: commonColors.black,
  white: commonColors.white,
  transparentWhite: commonColors.transparentWhite,
  transparentBlack: commonColors.transparentBlack
};

/**
 * A dark theme object.
 * @returns {ThemeColors}
 */
export const dark = {
  ...themeColors,
  black: commonColors.white,
  white: commonColors.black,
  transparentWhite: commonColors.transparentBlack,
  transparentBlack: commonColors.transparentWhite
};

export enum ThemeModeEnum {
  'light' = 'light',
  'dark' = 'dark',
  'system' = 'system'
}

export type ThemeMode = ThemeModeEnum.light | ThemeModeEnum.dark;

export default { light, dark };
