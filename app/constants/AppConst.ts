import Config from 'react-native-config';
const appVersion = 'v$(MARKETING_VERSION).($(CURRENT_PROJECT_VERSION))';

/**
 * A constant freezing object that contains the app value.
 */
export default Object.freeze({
  mobile: 'Mobile',
  poweredByCompany: 'Binary LifeStyle',
  company: 'Ashiq Gold',
  isDevelopment: __DEV__ || (Config.ENVIRONMENT ?? 'dev') === 'dev',
  environment: Config.ENVIRONMENT ?? 'dev',
  sentryUrl: Config.SENTRY_URL ?? '',
  apiUrl: Config.API_URL ?? '',
  baseUrl: Config.BASE_URL,
  sseUrl: Config.SSE_URL,
  https: appVersion,
  token: Config.TOKEN,
  //timeouts
  SPLASH_TIMEOUT: 1000,
  LIVE_RATES_API_TIMEOUT: 1200,
  MOBILE_NO: '+971 505453490',
  WHATSAPP_NO: '+971 505453490',
  LANDLINE_NO: '+971 3291660'
});
