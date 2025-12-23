import { I18n } from '@translations';

/**
 * An object that contains all of the possible error messages that can be returned by the API.
 * @readonly
 * @enum {string}
 */
const APIError: Record<string, string> = Object.freeze({
  somethingWentWrong: I18n.t('apiError:somethingWentWrong'),
  networkError: I18n.t('apiError:networkError'),
  serverError: I18n.t('apiError:serverError'),
  timeoutError: I18n.t('apiError:timeoutError'),
  clientError: I18n.t('apiError:clientError'),
  cancelError: I18n.t('apiError:cancelError'),
  connectionError: I18n.t('apiError:connectionError'),
  unexpectedError: I18n.t('apiError:unexpectedError'),
  cancelSagaError: I18n.t('apiError:cancelSagaError')
});

/**
 * A collection of error messages for the Yup validation schema.
 * @type {Object}
 */
const YupError: Record<string, string> = Object.freeze({
  requireEmailError: I18n.t('yupError:requireEmailError'),
  invalidEmailError: I18n.t('yupError:invalidEmailError'),
  requiredUsername: I18n.t('yupError:requiredUsername'),
  invalidUsername: I18n.t('yupError:invalidUsername'),
  requirePasswordError: I18n.t('yupError:requirePasswordError'),
  lengthPasswordError: I18n.t('yupError:lengthPasswordError'),
  confirmPasswordError: I18n.t('yupError:confirmPasswordError'),
  requireFieldError: I18n.t('yupError:requireFieldError'),
  max20Characters: I18n.t('yupError:max20Characters')
});

const Error: Record<string, string> = Object.freeze({
  linkingError: I18n.t('error:linkingError')
});

const Spacing = Object.freeze({
  empty: ' ',
  required: '*'
});

const Permissions = Object.freeze({
  ok: I18n.t('permissions:ok'),
  cancel: I18n.t('permissions:cancel'),
  openSetting: I18n.t('permissions:openSetting'),
  permissionRequestTitle: I18n.t('permissions:permissionRequestTitle')
});

const Tabs = Object.freeze({
  homeScreen: I18n.t('tabs:home'),
  liveRates: I18n.t('tabs:liveRates'),
  contactUs: I18n.t('tabs:contactUs'),
  products: I18n.t('tabs:products'),
  notifications: I18n.t('tabs:notifications'),
  news: I18n.t('tabs:news'),
  calendar: I18n.t('tabs:calendar'),
  more: I18n.t('tabs:more'),
  rateAlert: I18n.t('tabs:rateAlert'),
  chart: I18n.t('tabs:chart')
});

const ContactUs = Object.freeze({
  meetAtWorkplace: I18n.t('contactUs:meetAtWorkplace'),
  dropinAnytime: I18n.t('contactUs:dropinAnytime'),
  contactWithUs: I18n.t('contactUs:contactWithUs'),
  hereToHelp: I18n.t('contactUs:hereToHelp'),
  whereToFindUs: I18n.t('contactUs:whereToFindUs'),
  meetUs: I18n.t('contactUs:meetUs'),
  mailUsOn: I18n.t('contactUs:mailUsOn'),
  sendUsWhatsappMessage: I18n.t('contactUs:sendUsWhatsappMessage'),
  giveUsCall: I18n.t('contactUs:giveUsCall'),
  letUsKnowEmotions: I18n.t('contactUs:letUsKnowEmotions')
});

const Products = Object.freeze({
  purity: I18n.t('products:purity'),
  shape: I18n.t('products:shape'),
  netWeight: I18n.t('products:netWeight'),
  noDataFound: I18n.t('products:noDataFound')
});

const LiveRates = Object.freeze({
  sell: I18n.t('liveRates:sell'),
  buy: I18n.t('liveRates:buy'),
  low: I18n.t('liveRates:low'),
  high: I18n.t('liveRates:high'),
  bid: I18n.t('liveRates:bid'),
  ask: I18n.t('liveRates:ask')
});

const App = Object.freeze({
  forceUpdate: I18n.t('app:forceUpdate'),
  update: I18n.t('app:update'),
  updateToLatestVersion: I18n.t('app:updateToLatestVersion')
});

const Menu = Object.freeze({
  about: I18n.t('menu:about'),
  poweredBy: I18n.t('menu:poweredBy'),
  bankDetails: I18n.t('menu:bankDetails')
});

/**
 * Exporting all the strings in one object..
 * @type {Object.<string, Record<string, string>}
 */
export default Object.freeze({
  APIError,
  YupError,
  Error,
  Spacing,
  Permissions,
  Tabs,
  LiveRates,
  Products,
  ContactUs,
  App,
  Menu
});
