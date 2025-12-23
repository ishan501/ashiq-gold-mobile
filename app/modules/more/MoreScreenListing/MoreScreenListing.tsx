import React, { useMemo } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Icons from 'react-native-vector-icons/FontAwesome5';
import icons from '@assets/icons';
import { BaseIcon } from '@components/base-icon';
import { AppConst, ROUTES, Strings } from '@constants';
import { useTheme } from '@hooks';
import { moderateScale } from '@theme';
import { getCurrentVersion } from '@utils/CommonUtils';
import { navigateWithPush } from '@utils/NavigatorUtil';
import styleSheet from './MoreScreenListingStyles';

const Separator = () => {
  const { styles } = useTheme(styleSheet);
  return <View style={styles.itemSeparator} />;
};

type ListItemType = {
  name: string;
  separator?: boolean;
  icon: number;
  iconColor: string;
  route: string;
};

const ListItem = ({ name, separator = true, icon, iconColor, route }: ListItemType) => {
  const { styles, colors } = useTheme(styleSheet);
  return (
    <>
      <TouchableOpacity
        style={styles.listItemContainer}
        activeOpacity={0.7}
        onPress={() => {
          navigateWithPush(route);
        }}
      >
        <View style={styles.listItemRow}>
          <View style={styles.listItemIconContainer}>
            <BaseIcon name={icon} color={iconColor} />
          </View>
          <Text style={styles.listItemName}>{name}</Text>
          <Icons name="chevron-right" color={colors.white} size={moderateScale(16)} />
        </View>
      </TouchableOpacity>
      {!!separator && <Separator />}
    </>
  );
};

const MoreScreenListing = () => {
  const { styles, colors } = useTheme(styleSheet);
  const version = useMemo(() => {
    return getCurrentVersion();
  }, []);
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        {/* <ListItem name="Charts" icon={'chart-bar'} /> */}
        {/* <ListItem
          name={Strings.Tabs.products}
          iconColor={colors.black}
          icon={icons.product}
          route={ROUTES.ProductsScreen}
        /> */}
        <ListItem
          name="Notifications"
          iconColor={colors.black}
          icon={icons.notification}
          route={ROUTES.NotificationScreen}
        />
        <ListItem
          iconColor={colors.black}
          name="About Us"
          icon={icons.company}
          route={ROUTES.AboutScreen}
        />
        <ListItem
          iconColor={colors.black}
          name={Strings.Menu.bankDetails}
          icon={icons.bank}
          route={ROUTES.BankDetailsScreen}
        />
        <ListItem
          iconColor={colors.black}
          name={Strings.Tabs.news}
          icon={icons.news}
          route={ROUTES.NewsScreen}
        />
        <ListItem
          iconColor={colors.black}
          name={Strings.Tabs.rateAlert}
          icon={icons.rateAlert}
          separator={false}
          route={ROUTES.RateAlertScreen}
        />
      </ScrollView>
      <View style={styles.bottomContainer}>
        {!!version && <Text style={styles.versionText}>Version {version}</Text>}
        <Text style={styles.poweredBy}>
          {Strings.Menu.poweredBy}
          <Text style={styles.firmName}> {AppConst.poweredByCompany}</Text>
        </Text>
      </View>
    </View>
  );
};

export default MoreScreenListing;
