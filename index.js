import { AppRegistry, LogBox } from 'react-native';
import 'react-native-gesture-handler';
import 'reflect-metadata';
import { name as appName } from './app.json';
import App from './app/App';

LogBox.ignoreAllLogs(true);
LogBox.ignoreLogs([
  'EventEmitter.removeListener',
  'Require cycle:',
  'Non-serializable values were found in the navigation state. Check',
  "[react-native-gesture-handler] Seems like you're using an old API with gesture components"
]);

AppRegistry.registerComponent(appName, () => App);

/**
 * Used for data-only payload
 * Currently managed with notification payload
 */
// AppRegistry.registerHeadlessTask('ReactNativeFirebaseMessagingHeadlessTask', () => {
//   if (!onMessageReceived) {
//     // eslint-disable-next-line no-console
//     console.warn(
//       'No background message handler has been set. Set a handler via the "setBackgroundMessageHandler" method.'
//     );
//     return () => Promise.resolve();
//   }
//   return async (remoteMessage) => {
//     return await onMessageReceived(remoteMessage);
//   };
// });
