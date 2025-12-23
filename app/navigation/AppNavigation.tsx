import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React, { memo, useCallback } from 'react';
import { Platform, Text } from 'react-native';
import icons from '@assets/icons';
import { BaseIcon } from '@components/base-icon';
import { CustomHeader } from '@components/custom-header';
import { AppConst, ROUTES, Strings } from '@constants';
import { useTheme } from '@hooks';
import {
  ContactUsScreen,
  LiveRatesScreen,
  NotificationScreen,
  ProductsScreen,
  NewsScreen,
  // RateAlertScreen,
  ChartScreen,
  CalendarScreen,
  RateAlertScreen
} from '@modules/home';
import { AboutScreen, BankDetailsScreen } from '@modules/menu';
import { MoreScreen } from '@modules/more';
import { SplashScreen } from '@modules/splash';
import { navigatePop, navigationRef } from '@utils/NavigatorUtil';
import styleSheet from './AppNavigationStyles';

const Tab = createBottomTabNavigator();

type TabIconProps = {
  name: number;
  focused: boolean;
  size: number;
};

type TabLabelProps = {
  focused: boolean;
  color: string;
  position: any;
  children: string;
};

const resetStacksOnTabClicks = ({ navigation }: any) => ({
  tabPress: (e: any) => {
    try {
      navigatePop(0, true);
    } catch (e) {}
  }
});

const TabIcon = memo(({ focused = false, name, size = 24 }: TabIconProps) => {
  const { colors } = useTheme();
  return <BaseIcon {...{ name, size }} color={focused ? colors.secondary : colors.white} />;
});

const LiveRatesHeader = () => <CustomHeader isDropdown isCenter />;
const ContactUsHeader = () => <CustomHeader title={Strings.Tabs.contactUs} />;
const ProductsHeader = () => <CustomHeader showBack isBottomLine title={Strings.Tabs.products} />;
const NotificationsHeader = () => <CustomHeader showBack title={Strings.Tabs.notifications} />;
// const RateAlertHeader = () => <CustomHeader title={Strings.Tabs.rateAlert} />;
const ChartHeader = () => <CustomHeader title={Strings.Tabs.chart} />;
const NewsHeader = () => <CustomHeader title={Strings.Tabs.news} />;
const MoreHeader = () => <CustomHeader title={Strings.Tabs.more} />;
const AboutHeader = () => <CustomHeader showBack title={Strings.Menu.about} />;
const BankDetailsHeader = () => <CustomHeader showBack title={Strings.Menu.bankDetails} />;

const MoreStack = createStackNavigator();

const MoreStackComponent = () => {
  return (
    <MoreStack.Navigator initialRouteName={ROUTES.MoreScreen}>
      <MoreStack.Screen
        name={ROUTES.MoreScreen}
        component={MoreScreen}
        options={{
          header: () => {}
        }}
      />
      <MoreStack.Screen
        name={ROUTES.NotificationScreen}
        component={NotificationScreen}
        options={{
          header: () => {}
        }}
      />
      <MoreStack.Screen
        name={ROUTES.AboutScreen}
        component={AboutScreen}
        options={{
          header: () => {}
        }}
      />
      <MoreStack.Screen
        name={ROUTES.BankDetailsScreen}
        component={BankDetailsScreen}
        options={{
          header: () => {}
        }}
      />
      <MoreStack.Screen
        name={ROUTES.NewsScreen}
        component={NewsScreen}
        options={{
          header: () => {}
        }}
      />
      <MoreStack.Screen
        name={ROUTES.RateAlertScreen}
        component={RateAlertScreen}
        options={{
          header: () => {}
        }}
      />
      {/* <MoreStack.Screen
        name={ROUTES.ProductsScreen}
        component={ProductsScreen}
        options={{
          header: ProductsHeader
        }}
      /> */}
    </MoreStack.Navigator>
  );
};

const BottomTabs = () => {
  const { colors, styles } = useTheme(styleSheet);

  const ContactUsIcon = useCallback(
    ({ focused }: TabIconProps) => <TabIcon name={icons.contact} size={24} {...{ focused }} />,
    []
  );
  const LiveRateIcon = useCallback(
    ({ focused }: TabIconProps) => <TabIcon name={icons.liveRates} size={24} {...{ focused }} />,
    []
  );

  const ProductIcon = useCallback(
    ({ focused }: TabIconProps) => <TabIcon name={icons.product} size={24} {...{ focused }} />,
    []
  );

  const CalendarIcon = useCallback(
    ({ focused }: TabIconProps) => <TabIcon name={icons.calendar2} size={24} {...{ focused }} />,
    []
  );

  const NewsIcon = useCallback(
    ({ focused }: TabIconProps) => <TabIcon name={icons.news} size={24} {...{ focused }} />,
    []
  );

  // Replace RateAlertIcon with ChartIcon
  const ChartIcon = useCallback(
    ({ focused }: TabIconProps) => <TabIcon name={icons.chart} size={24} {...{ focused }} />,
    []
  );

  const MoreIcon = useCallback(
    ({ focused }: TabIconProps) => <TabIcon name={icons.more} size={24} {...{ focused }} />,
    []
  );

  const TabBarText = useCallback(
    ({ focused, children }: TabLabelProps) => {
      return (
        <Text
          style={[
            styles.tabBarLabel,
            focused ? styles.tabBarLabelSelected : styles.tabBarLabelUnSelected
          ]}
        >
          {children}
        </Text>
      );
    },
    [styles]
  );

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarLabel: TabBarText,
        tabBarAllowFontScaling: true,
        tabBarLabelPosition: 'below-icon',
        tabBarIconStyle: styles.tabBarIcon,
        tabBarInactiveTintColor: colors.tabBlack,
        tabBarHideOnKeyboard: Platform.OS === 'android',
        tabBarActiveTintColor: colors.tabBlack
      }}
      initialRouteName={ROUTES.LiveRatesScreen}
    >
      <Tab.Screen
        name={ROUTES.ContactUsScreen}
        component={ContactUsScreen}
        options={{
          tabBarStyle: [
            styles.tabBar,
            {
              borderWidth: 0
            }
          ],
          tabBarIcon: ContactUsIcon,
          title: Strings.Tabs.contactUs,
          header: () => {}
        }}
      />

      <Tab.Screen
        name={ROUTES.ChartScreen}
        component={ChartScreen}
        options={{
          tabBarIcon: ChartIcon,
          title: Strings.Tabs.chart,
          header: () => {}
        }}
      />

      <Tab.Screen
        name={ROUTES.LiveRatesScreen}
        component={LiveRatesScreen}
        options={{
          tabBarIcon: LiveRateIcon,
          header: () => {},
          title: Strings.Tabs.liveRates
        }}
      />
      <Tab.Screen
        name={ROUTES.CalendarScreen}
        component={CalendarScreen}
        options={{
          tabBarIcon: CalendarIcon,
          title: Strings.Tabs.calendar,
          header: () => {}
        }}
      />
      <Tab.Screen
        name={ROUTES.MoreRootScreen}
        component={MoreStackComponent}
        listeners={resetStacksOnTabClicks}
        options={{
          tabBarIcon: MoreIcon,
          title: Strings.Tabs.more,
          headerShown: false
        }}
      />
    </Tab.Navigator>
  );
};

export type RootStackParamList = {
  [ROUTES.Home]: undefined;
  [ROUTES.Splash]: undefined;
  [ROUTES.LiveRatesScreen]: undefined;
  [ROUTES.ContactUsScreen]: undefined;
  [ROUTES.MoreScreen]: undefined;
};

const RootStack = createStackNavigator<RootStackParamList>();

function InitializeReactNavigationDevTools(): void {
  const { useFlipper, useReduxDevToolsExtension } = require('@react-navigation/devtools');
  useFlipper(navigationRef);
  useReduxDevToolsExtension(navigationRef);
}

const AppContainer = () => {
  if (AppConst.isDevelopment) {
    InitializeReactNavigationDevTools();
  }

  return (
    <NavigationContainer ref={navigationRef}>
      <RootStack.Navigator initialRouteName={ROUTES.Splash}>
        <RootStack.Screen
          name={ROUTES.Splash}
          component={SplashScreen}
          options={{
            headerShown: false
          }}
        />
        <RootStack.Screen
          name={ROUTES.Home}
          component={BottomTabs}
          options={{
            headerShown: false
          }}
        />
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

export default AppContainer;
