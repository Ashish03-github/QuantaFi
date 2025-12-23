import {
  View,
  Text,
  Image,
  StatusBar,
  ScrollView,
  StyleSheet,
} from 'react-native';
import React from 'react';
import {
  DrawerItem,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';
import {useTheme} from '../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../theme/theme.type';
import {BellIcon, DebtIcon, LogoutIcon, ProfileIcon} from '../../assets/icons';
import {useDispatch, useSelector} from 'react-redux';
import {logoutUser} from '../redux/reducers/login/index.action';
import {logout} from '../redux/reducers/login';
import {
  loggedInUserSliceValue,
  resetLoggedInData,
} from '../redux/reducers/user';
import {signOut} from '../utils/helper';
import {validateOnlyChacters} from '../utils/validations';
import Bank from '../modules/Plaid/assets/Bank';

const DrawerNavigation: React.FC<DrawerContentComponentProps> = props => {
  const dispatch = useDispatch();
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  // hook
  const loggedInUser = useSelector(loggedInUserSliceValue);
  const firstName = loggedInUser.user?.userProfile?.firstName || '';
  const lastName = loggedInUser.user?.userProfile?.lastName || '';
  const rawName = `${firstName} ${lastName}`.trim();
  const cleanName = validateOnlyChacters(rawName) || '';

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View>
        <View style={styles.logoContainer}>
          <Image source={Colors.logo} style={styles.logo} />
          {!loggedInUser.loading ? (
            <>
              <Text style={styles.userName}>{cleanName}</Text>
              <Text
                style={
                  styles.userEmail
                }>{`${loggedInUser.user?.userProfile?.email}`}</Text>
            </>
          ) : (
            <>
              <Text style={styles.userName}>loading ...</Text>
              <Text style={styles.userEmail}>loading ...</Text>
            </>
          )}
        </View>

        <View style={styles.navItems}>
          <DrawerItem
            icon={props => (
              <DebtIcon
                color={props.focused ? Colors.primaryColor : Colors.white}
              />
            )}
            label={props => (
              <>
                <Text
                  style={[
                    styles.buttonText,
                    {color: props.focused ? Colors.primaryColor : Colors.white},
                  ]}>
                  Debt Management
                </Text>
                <Text
                  style={[
                    styles.buttonTextSub,
                    {color: props.focused ? Colors.primaryColor : Colors.white},
                  ]}>
                  Create or adjust your debt tracking profile here
                </Text>
              </>
            )}
            onPress={() => props.navigation.navigate('Debt')}
          />
          <DrawerItem
            icon={props => (
              <BellIcon
                color={props.focused ? Colors.primaryColor : Colors.white}
              />
            )}
            label={props => (
              <>
                <Text
                  style={[
                    styles.buttonText,
                    {color: props.focused ? Colors.primaryColor : Colors.white},
                  ]}>
                  Notifications
                </Text>
                <Text
                  style={[
                    styles.buttonTextSub,
                    {color: props.focused ? Colors.primaryColor : Colors.white},
                  ]}>
                  Enable push or email notifications here
                </Text>
              </>
            )}
            onPress={() => props.navigation.navigate('Notifications')}
          />
          <DrawerItem
            icon={props => (
              <ProfileIcon
                color={props.focused ? Colors.primaryColor : Colors.white}
              />
            )}
            label={props => (
              <>
                <Text
                  style={[
                    styles.buttonText,
                    {color: props.focused ? Colors.primaryColor : Colors.white},
                  ]}>
                  User Profile & Settings
                </Text>
                <Text
                  style={[
                    styles.buttonTextSub,
                    {color: props.focused ? Colors.primaryColor : Colors.white},
                  ]}>
                  Manage account settings
                </Text>
              </>
            )}
            onPress={() => props.navigation.navigate('MyProfile')}
          />

          <DrawerItem
            icon={props => (
              <Bank
                iconName="bank-outline"
                color={props.focused ? Colors.primaryColor : Colors.white}
              />
            )}
            label={props => (
              <>
                <Text
                  style={[
                    styles.buttonText,
                    {color: props.focused ? Colors.primaryColor : Colors.white},
                  ]}>
                  Bank Accounts
                </Text>
                <Text
                  style={[
                    styles.buttonTextSub,
                    {color: props.focused ? Colors.primaryColor : Colors.white},
                  ]}>
                  Manage your bank accounts securely
                </Text>
              </>
            )}
            onPress={() => props.navigation.navigate('BankAccounts')}
          />
        </View>
      </View>

      <View style={styles.navItems}>
        <DrawerItem
          icon={props => (
            <LogoutIcon
              color={props.focused ? Colors.primaryColor : Colors.white}
            />
          )}
          label={props => (
            <>
              <Text
                style={[
                  styles.buttonText,
                  {color: props.focused ? Colors.primaryColor : Colors.white},
                ]}>
                Log out
              </Text>
              <Text
                style={[
                  styles.buttonTextSub,
                  {color: props.focused ? Colors.primaryColor : Colors.white},
                ]}>
                Log out from the QuantaFI app
              </Text>
            </>
          )}
          onPress={async () => [
            await signOut(),
            dispatch(logoutUser()),
            dispatch(resetLoggedInData()),
          ]}
        />
      </View>
    </ScrollView>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      ...Layout.fill,
      overflow: 'scroll',
      paddingTop: StatusBar.currentHeight
        ? StatusBar.currentHeight + 15
        : 24 + 15,
      paddingBottom: 10,
      backgroundColor: Colors.backgroundColor2,
      justifyContent: 'space-between',
    },
    logoContainer: {
      paddingHorizontal: 15,
    },
    logo: {
      height: 40,
      width: 40 * 0.833,
    },
    userName: {
      ...Fonts.font600,
      ...Fonts.bigFontSize,
      color: Colors.white,
      marginTop: 10,
    },
    userEmail: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.white,
    },
    navItems: {
      borderTopColor: Colors.grey,
      borderTopWidth: 1,
      marginTop: 15,
    },
    buttonText: {
      ...Fonts.font500,
      ...Fonts.mediumFontSize,
    },
    buttonTextSub: {
      ...Fonts.font500,
      ...Fonts.smallFontSize,
    },
  });

export default DrawerNavigation;
