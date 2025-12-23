import React from 'react';
import { Pressable, Text, View, type TextStyle } from 'react-native';
import Icons from 'react-native-vector-icons/Ionicons';
import icons from '@assets/icons';
import { BaseIcon } from '@components/base-icon';
import { AppConst, Strings } from '@constants';
import { useTheme } from '@hooks';
import { moderateScale, verticalScale } from '@theme';
import { LinkingType, openUrl } from '@utils/LinkingUtils';
import { Content } from '../../../../../components/content';
import styleSheet from './MeetWorkplaceStyles';
import type { TabSelectedType } from '../../ContactUsTypes';
import { rawNumber } from '@utils/CommonUtils';

type ICardProps = {
  title: string;
  phone: string;
  time: string;
  address: string;
  phoneText: string;
  whatsapp: string;
  whatsappText: string;
  website: string;
};

const AddressCard = ({
  title,
  phone,
  address,
  time,
  whatsapp2,
  phone2,
  phoneText,
  phoneText2,
  whatsappText2,
  whatsapp,
  whatsappText,
  website
}: ICardProps) => {
  const { styles, colors } = useTheme(styleSheet);
  const whatsappIconStyle = [styles.icon, { color: colors.green }];
  const phoneTextStyle = [
    styles.subTitle,
    {
      textDecorationLine: 'underline',
      color: colors.skyBlue
    }
  ];
  return (
    <View style={styles.cardContainer}>
      <Text numberOfLines={1} adjustsFontSizeToFit style={styles.title}>
        {title}
      </Text>
      <View style={[styles.iconsRow, { marginBottom: verticalScale(4) }]}>
        <Icons name={'logo-whatsapp'} size={moderateScale(19)} style={whatsappIconStyle} />
        <Pressable
          onPress={() => {
            openUrl(whatsapp, LinkingType.WHATSAPP);
          }}
        >
          <Text style={phoneTextStyle as TextStyle}>{whatsappText}</Text>
        </Pressable>
      </View>
      {/* <View style={[styles.iconsRow, { marginBottom: verticalScale(4) }]}>
        <Icons name={'logo-whatsapp'} size={moderateScale(19)} style={whatsappIconStyle} />
        <Pressable
          onPress={() => {
            openUrl(whatsapp2, LinkingType.WHATSAPP);
          }}
        >
          <Text style={phoneTextStyle as TextStyle}>{whatsappText2}</Text>
        </Pressable>
      </View> */}
      <View style={styles.iconsRow}>
        <View style={styles.icon}>
          <BaseIcon name={icons.call} size={16} color={colors.white} />
        </View>
        <Pressable
          onPress={() => {
            openUrl(phone, LinkingType.PHONE);
          }}
        >
          <Text style={phoneTextStyle as TextStyle}>{phoneText}</Text>
        </Pressable>
      </View>
      <View style={styles.iconsRow}>
        <View style={styles.icon}>
          <BaseIcon name={icons.landline} size={16} color={colors.white} />
        </View>
        <Pressable
          onPress={() => {
            openUrl(phone2, LinkingType.PHONE);
          }}
        >
          <Text style={phoneTextStyle as TextStyle}>{phoneText2}</Text>
        </Pressable>
      </View> 
      <View style={styles.iconsRow}>
        <View style={styles.icon}>
          <BaseIcon name={icons.location} size={16} color={colors.white} />
        </View>
        <Text style={styles.subTitle}>{address}</Text>
      </View>
      <View style={styles.iconsRow}>
        <View style={styles.icon}>
          <BaseIcon name={icons.time} size={16} color={colors.white} />
        </View>
        <Text style={styles.subTitle}>{time}</Text>
      </View>
      {/* <View style={styles.iconsRow}>
        <View style={styles.icon}>
          <BaseIcon name={icons.website} size={15} color={colors.white} />
        </View>
        <Pressable
          onPress={() => {
            openUrl(website, LinkingType.WEBSITE);
          }}
        >
          <Text style={phoneTextStyle as TextStyle}>{website}</Text>
        </Pressable>
      </View> */}
    </View>
  );
};

const addressData = 'Deira Waterfront Properties 1, Gold Souq Extension Hind Plaza 6A 3rd Floor, Office 309, 310, Deira, Dubai - U.A.E.';

const MeetWorkplace = ({ isTabSelected }: TabSelectedType) => {
  const { styles } = useTheme(styleSheet);
  return (
    <Content style={isTabSelected && styles.contentStyle} title={Strings.ContactUs.meetAtWorkplace}>
      <AddressCard
        title={'Ashiq Gold & Jewellery'}
        address={addressData}
        phone={rawNumber(AppConst.MOBILE_NO)}
        phoneText={AppConst.MOBILE_NO}
        phone2={rawNumber(AppConst.LANDLINE_NO)}
        phoneText2={AppConst.LANDLINE_NO}
        whatsapp={rawNumber(AppConst.WHATSAPP_NO)}
        whatsappText={AppConst.WHATSAPP_NO}
        time={'10:00 AM to 8:00PM'}
        website={''}
      />
    </Content>
  );
};

export default MeetWorkplace;
