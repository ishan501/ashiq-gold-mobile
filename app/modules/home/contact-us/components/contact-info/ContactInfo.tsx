import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import LocalIcons from '@assets/icons';
import { BaseIcon } from '@components/base-icon';
import { Strings } from '@constants';
import { useTheme } from '@hooks';
import { LinkingType, openUrl } from '@utils/LinkingUtils';
import { Content } from '../../../../../components/content';
import styleSheet from './ContactInfoStyles';
import type { TabSelectedType } from '../../ContactUsTypes';

type ICardProps = {
  title: string;
  subTitle: string;
  icon?: number | 'mail-outline' | 'call-outline' | 'logo-whatsapp';
  localIcon?: number;
  color?: string;
  imageType?: 'local' | 'font';
  onPress: () => void;
};

type ISocialIconProps = {
  url: number | any;
  onPress: () => void;
};

export const SocialIcon = ({ url, onPress }: ISocialIconProps) => {
  const { styles } = useTheme(styleSheet);
  return (
    <Pressable onPress={onPress}>
      <Image source={url} style={styles.socialIcons} />
    </Pressable>
  );
};

const Card = ({
  onPress,
  localIcon,
  imageType = 'font',
  title,
  subTitle,
  icon,
  color
}: ICardProps) => {
  const { styles } = useTheme(styleSheet);
  return (
    <Pressable style={styles.cardContainer} onPress={onPress}>
      {imageType === 'font' && icon ? (
        <BaseIcon name={icon} size={28} style={styles.icon} {...{ color }} />
      ) : (
        <Image source={localIcon!} style={styles.whatsapp} />
      )}
      <View style={styles.divider} />
      <View style={styles.column}>
        <Text style={styles.title}>{title}</Text>
        <Text textBreakStrategy="simple" style={styles.subTitle}>
          {subTitle}
        </Text>
      </View>
    </Pressable>
  );
};

//TODO: remove temporary model
const model = {
  email: 'ASHIQGOLDSINCE2025@GMAIL.COM',
  whatsapp: '1234567890',
  phone: '1234567890',
  twitter: '',
  twitterFallback: 'https://twitter.com',
  instagram: '',
  instagramFallback: 'https://www.instagram.com',
  facebook: '',
  facebookFallback: 'https://www.facebook.com'
};

const ContactInfo = ({ isTabSelected }: TabSelectedType) => {
  const { styles, colors } = useTheme(styleSheet);
  return (
    <Content
      style={isTabSelected && styles.contentStyle}
      title={Strings.ContactUs.contactWithUs}
      subTitle={Strings.ContactUs.hereToHelp}
    >
      <View style={styles.spacing} />
      <Card
        color={colors.white}
        icon={LocalIcons.email}
        title={Strings.ContactUs.mailUsOn}
        subTitle={model.email?.toLowerCase()}
        onPress={() => {
          openUrl(model.email, LinkingType.EMAIL);
        }}
      />
      <View style={styles.footerIconContainer}>
        <SocialIcon
          url={LocalIcons.twitter}
          onPress={() => {
            openUrl(model.twitter, LinkingType.TWITTER, model.twitterFallback);
          }}
        />
        <SocialIcon
          url={LocalIcons.facebook}
          onPress={() => {
            openUrl(model.facebook, LinkingType.FACEBOOK, model.facebookFallback);
          }}
        />
        <SocialIcon
          url={LocalIcons.instagram}
          onPress={() => {
            openUrl(model.instagram, LinkingType.INSTAGRAM, model.instagramFallback);
          }}
        />
        {/* <SocialIcon
          url={LocalIcons.tiktok}
          onPress={() => {
            openUrl(model.tiktok, LinkingType.TIKTOK, model.tiktokFallback);
          }}
        /> */}
      </View>
      <Text style={styles.footerText}>{Strings.ContactUs.letUsKnowEmotions}</Text>
    </Content>
  );
};

export default ContactInfo;
