import React from 'react';
import { ScrollView, Text, View, useWindowDimensions } from 'react-native';
import RenderHtml from 'react-native-render-html';
import fonts from '@assets/fonts';
import { BackgroundView } from '@components/background-view';
import { Content } from '@components/content';
import { EmptyList } from '@components/empty-list';
import { AppConst, Strings } from '@constants';
import { useTheme } from '@hooks';
import styleSheet from './AboutScreenStyles';
import useAbout from './useAbout';
import { CustomHeader } from '@components';

const AboutScreen = () => {
  const { styles } = useTheme(styleSheet);
  const { width } = useWindowDimensions();
  const { aboutUsData, isLoading } = useAbout();
  return (
    <View style={styles.rootBgContainer}>
      <BackgroundView style={styles.container}>
        <CustomHeader showBack title={Strings.Menu.about} />
        <Content isView style={styles.contentStyle} containerStyle={styles.contentContainer}>
          <Text numberOfLines={1} adjustsFontSizeToFit style={styles.headerLiveRatesText}>
            {AppConst.company}
          </Text>
          {!isLoading && !aboutUsData ? (
            <View style={styles.emptyList}>
              <EmptyList />
            </View>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              {aboutUsData && (
                <RenderHtml
                  contentWidth={width}
                  baseStyle={styles.htmlBaseStyle}
                  defaultTextProps={{
                    style: styles.text
                  }}
                  systemFonts={[fonts.regular, fonts.medium, fonts.bold, fonts.semiBold]}
                  source={{ html: aboutUsData }}
                />
              )}
            </ScrollView>
          )}
        </Content>
      </BackgroundView>
    </View>
  );
};

export default AboutScreen;
