import React from 'react';
import { Text, View, useWindowDimensions } from 'react-native';
import RenderHtml from 'react-native-render-html';
import fonts from '@assets/fonts';
import { BackgroundView } from '@components/background-view';
import { Content } from '@components/content';
import { EmptyList } from '@components/empty-list';
import { Strings } from '@constants';
import { useTheme } from '@hooks';
import styleSheet from './BankDetailsStyles';
import useBankDetails from './useBankDetails';
import { CustomHeader } from '@components';

const BankDetailsScreen = () => {
  const { styles } = useTheme(styleSheet);
  const { width } = useWindowDimensions();
  const { bankDetails, isLoading } = useBankDetails();
  return (
    <View style={styles.rootBgContainer}>
      <BackgroundView style={styles.container}>
        <CustomHeader showBack title={Strings.Menu.bankDetails} />
        <Content style={styles.contentStyle} containerStyle={styles.contentContainer}>
          <Text style={styles.headerLiveRatesText}>{Strings.Menu.bankDetails}</Text>
          {bankDetails && (
            <RenderHtml
              contentWidth={width}
              baseStyle={styles.htmlBaseStyle}
              defaultTextProps={{
                style: styles.text
              }}
              systemFonts={[fonts.regular, fonts.medium, fonts.bold, fonts.semiBold]}
              source={{ html: bankDetails }}
            />
          )}
          {!isLoading && !bankDetails && (
            <View style={styles.emptyList}>
              <EmptyList />
            </View>
          )}
        </Content>
      </BackgroundView>
    </View>
  );
};

export default BankDetailsScreen;
