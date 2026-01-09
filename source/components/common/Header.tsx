import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
  Image,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import {useFocusEffect, useNavigationState, useRoute} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation, StackNavigation} from '../../navigation';

import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import {useTheme} from '../../hooks';
import {BellIcon, MenuIcon} from '../../../assets/icons';
import {btnOpacity} from '../../theme/variables';
import { useNotificationStore } from '../../zustang/store/useNotificationStore';

interface HeaderProps {
  headerText?: string;
  onBackPress?: () => void;
}

const Header: React.FC<HeaderProps> = props => {
  const route = useRoute();
  const navigation = useNavigation<DrawerNavigation>();
  const unreadNotification = useNotificationStore((s) => s.unreadNotification);
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <>
      <View style={[styles.container]}>
        <View style={Layout.rowHCenter}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <MenuIcon testID="menu-icon" color={Colors.white} />
          </TouchableOpacity>
          {route.name === 'Home' ? (
            <Image source={Colors.logo} style={styles.logo} />
          ) : (
            <Pressable
              // activeOpacity={btnOpacity}
              testID="back-button"
              style={styles.backBtn}
              onPress={
                props.onBackPress
                  ? props.onBackPress
                  : () => navigation.goBack()
                // () => console.log('pressedd')
              }>
              <Icon
                name="chevron-left"
                size={25}
                color={Colors.backgroundColor}
              />
            </Pressable>
          )}
          {props.headerText && (
            <Text testID="header" style={styles.headerText}>
              {props.headerText.trim().length > 22
                ? props.headerText.trim().slice(0, 22) + '...'
                : props.headerText.trim()}
            </Text>
          )}
        </View>
        <View style={Layout.rowHCenter}>
          {route.name !== 'Notifications' && (
            <TouchableOpacity
              activeOpacity={btnOpacity}
              onPress={() => navigation.navigate('Notifications',{ fromNotification:true })}>
              <BellIcon testID="bell-icon" color={Colors.white} />
              {unreadNotification && <View style={styles.badge} />}
            </TouchableOpacity>
          )}
        </View>
      </View>
    </>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      ...Layout.rowHCenter,
      ...Layout.justifyContentBetween,
      paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 5 : 30,
      paddingHorizontal: 20,
      paddingBottom: 20,
    },
    logo: {
      height: 28,
      width: 28 * 0.833,
      marginLeft: 10,
    },
    backBtn: {
      ...Layout.center,
      marginLeft: 10,
      backgroundColor: Colors.white,
      borderRadius: 1000,
    },
    headerText: {
      ...Fonts.font600,
      ...Fonts.mediumFontSize,
      color: Colors.white,
      marginLeft: 10,
    },
    badge: {
      position: 'absolute',
      top: -2,
      right: -2,
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: 'red',
    },
  });

export default Header;
