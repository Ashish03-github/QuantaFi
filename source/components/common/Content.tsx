import {View, StyleSheet, GestureResponderEvent, Image} from 'react-native';
import React from 'react';
import type {FC, PropsWithChildren} from 'react';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';

import {useKeyboard, useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import Header from './Header';
import BottomTab from './BottomTab';
import Button from './Button';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../redux/store';
import {DrawerNavigation} from '../../navigation';
import LinearGradient from 'react-native-linear-gradient';
import {getLoggedinUserDetails} from '../../redux/reducers/user/index.actions';
import BottomSheet from './BottomSheet';
import {VerifyEmail, SavePersonalInfo} from '../pages/Home';

type ContentProps = PropsWithChildren<{
  loading?: boolean;
  noBottom?: boolean;
  headerText?: string;
  containerPadding?: number;
  onBackPress?: () => void;
  bottomSheetTitle?: string;
  bottomSheetHeight?: number;
  showBottomSheet?: boolean;
  bottomButtonLabel?: string;
  bottomButtonLoading?: boolean;
  onCloseBottomSheet?: () => void;
  bottomSheetContent?: JSX.Element | JSX.Element[];
  bottomButtonOnPress?: (event: GestureResponderEvent) => void;
}>;

const Content: FC<ContentProps> = props => {
  const route = useRoute();
  const {keyboardOpen} = useKeyboard();
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const bottomTabs = [
    'Home',
    'Debt',
    'Bills',
    'Budget',
    'Savings',
    'Expenses',
    'MyProfile',
    'Reporting',
    'GoalDetails',
    ,
    'Notifications',
  ];

  const dispatch = useDispatch();
  const navigation = useNavigation<DrawerNavigation>();
  const loginReducer = useSelector((state: RootState) => state.loginReducer);
  const loggedInUser = useSelector((state: RootState) => state.loggedInUser);

  React.useEffect(() => {
    if (loginReducer.userDetails?.accessToken) {
      dispatch(getLoggedinUserDetails());
    }
  }, [loginReducer, dispatch]);

  // React.useEffect(() => {
  //   console.log(loggedInUser);
  // }, [loggedInUser]);

  useFocusEffect(
    React.useCallback(() => {
      if (!loginReducer.userDetails) {
        navigation.navigate('Login');
        // setLogoutModal(false);
      }
    }, [loginReducer]),
  );

  return (
    <View style={[styles.container]}>
      <Image
        source={require('../../../assets/images/contentbg.jpg')}
        style={[styles.image, StyleSheet.absoluteFill]}
      />
      <LinearGradient
        colors={Colors.contentGradient}
        style={[styles.image, StyleSheet.absoluteFill]}></LinearGradient>
      <Header headerText={props.headerText} onBackPress={props.onBackPress} />

      <View
        style={{
          paddingHorizontal: props.containerPadding
            ? props.containerPadding
            : 20,
          paddingBottom: keyboardOpen
            ? 20
            : bottomTabs.includes(route.name) && !props.bottomButtonLabel
            ? 250
            : props.bottomButtonLabel
            ? 250
            : 20,
        }}>
        {props.children}
      </View>

      {/* {props.loading ? <FishingIconLoader /> : null} */}

      {keyboardOpen || props.noBottom ? null : bottomTabs.includes(
          route.name,
        ) && !props.bottomButtonLabel ? (
        <BottomTab />
      ) : props.bottomButtonLabel ? (
        <Button
          disabled={props.bottomButtonLoading}
          label={props.bottomButtonLabel ? props.bottomButtonLabel : ''}
          onPress={props.bottomButtonOnPress}
          withGradient={false}
          style={{borderRadius: 100}}
          textStyle={Fonts.mediumFontSize}
        />
      ) : null}

<<<<<<< HEAD
      {!loginReducer.loading ? null : (
        <>
          {!loginReducer.userDetails?.emailVerified ? (
            <BottomSheet open height={340} title="Verfiy your email">
              <VerifyEmail />
            </BottomSheet>
          ) : !loggedInUser.loading &&
            !(
              loggedInUser.user?.userProfile.firstName ||
              loggedInUser.user?.userProfile.lastName ||
              loggedInUser.user?.userProfile.phoneNumber
            ) ? (
            <BottomSheet
              open={false}
              height={480}
              title="Save your profile details">
              <SavePersonalInfo />
            </BottomSheet>
          ) : props.showBottomSheet && props.bottomSheetTitle ? (
            <BottomSheet
              open={props.showBottomSheet}
              onClose={props.onCloseBottomSheet}
              height={props.bottomSheetHeight}
              title={props.bottomSheetTitle}>
              {props.bottomSheetContent}
            </BottomSheet>
          ) : null}
        </>
      )}
=======
      {!loginReducer.userDetails?.emailVerified ? (
        <BottomSheet open height={340} title="Verfiy your email">
          <VerifyEmail />
        </BottomSheet>
      ) : !loggedInUser.loading &&
        !(
          loggedInUser.user?.userProfile.firstName ||
          loggedInUser.user?.userProfile.lastName ||
          loggedInUser.user?.userProfile.phoneNumber
        ) ? (
        <BottomSheet
<<<<<<< HEAD
<<<<<<< HEAD
          open={false} // uncomment it
=======
          open={true} // uncomment it
>>>>>>> 932f68b (changes)
=======
          open={true} // uncomment it
>>>>>>> d18849a (changes)
          height={480}
          title="Save your profile details">
          <SavePersonalInfo />
        </BottomSheet>
      ) : props.showBottomSheet && props.bottomSheetTitle ? (
        <BottomSheet
          open={props.showBottomSheet}
          onClose={props.onCloseBottomSheet}
          height={props.bottomSheetHeight}
          title={props.bottomSheetTitle}>
          {props.bottomSheetContent}
        </BottomSheet>
      ) : null}
>>>>>>> 8a8bbf1 (changes)
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.backgroundColor,
      paddingTop: 10,
      position: 'relative',
    },
    image: {
      ...Layout.screenWidth,
      height: Layout.screenHeight.height / 2,
    },
  });

export default Content;
