import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
  Image,
} from 'react-native';
import React from 'react';
import {useRoute} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '../../navigation';

import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import {useTheme} from '../../hooks';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {BellIcon, MenuIcon} from '../../../assets/icons';
import {btnOpacity} from '../../theme/variables';

interface HeaderProps {
  headerText?: string;
  onBackPress?: () => void;
}

const Header: React.FC<HeaderProps> = props => {
  const route = useRoute();
  const navigation = useNavigation<StackNavigation>();

  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <>
      <View style={[styles.container]}>
        <View style={Layout.rowHCenter}>
          <Pressable
            style={styles.backBtn}
            // onPress={
            //   props.onBackPress ? props.onBackPress : () => navigation.goBack()
            //   // () => console.log('pressedd')
            // }
          >
            <MenuIcon color={Colors.white} />
          </Pressable>
          {route.name === 'Home' ? (
            <Image source={Colors.logo} style={styles.logo} />
          ) : (
            <Pressable
              // activeOpacity={btnOpacity}
              style={styles.backBtn}
              onPress={
                props.onBackPress
                  ? props.onBackPress
                  : () => navigation.goBack()
                // () => console.log('pressedd')
              }>
              <Icon name="arrow-left" size={25} color={Colors.lightGrey} />
            </Pressable>
          )}
          {props.headerText && (
            <Text style={styles.headerText}>
              {props.headerText.trim().length > 22
                ? props.headerText.trim().slice(0, 22) + '...'
                : props.headerText.trim()}
            </Text>
          )}
        </View>
        <View style={Layout.rowHCenter}>
          <TouchableOpacity
            activeOpacity={btnOpacity}
            style={styles.backBtn}
            // onPress={() => navigation.navigate('Notifications')}
          >
            <BellIcon color={Colors.white} />
          </TouchableOpacity>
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
    },
    backBtn: {
      marginRight: 10,
    },
    headerText: {
      ...Fonts.font500,
      ...Fonts.bigFontSize,
      color: Colors.lightGrey,
    },
  });

export default Header;
