import {
  View,
  StyleSheet,
  GestureResponderEvent,
  Image,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React, {useState} from 'react';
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
import {
  VerifyEmail,
  SavePersonalInfo,
} from '../../modules/Dashboard/components/page';
import {isPlatformIos} from '../../utils/helper';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {scale, verticalScale} from '../../theme/scale';
import AsyncStorage from '@react-native-async-storage/async-storage';
import BannerAdComponent from './BannerAdComponent';
import adUnits from '../../utils/bannerAdsId';

type ContentProps = PropsWithChildren<{
  testID?: string;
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
  const [loginProvider, setLoginProvider] = useState('');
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
    'Notifications',
  ];

  const dispatch = useDispatch();
  const navigation = useNavigation<DrawerNavigation>();
  const loginReducer = useSelector((state: RootState) => state.loginReducer);
  const loggedInUser = useSelector((state: RootState) => state.loggedInUser);
  const userProfile = loggedInUser.user?.userProfile;
  const showSaveInfoSheet =
    userProfile &&
    (!userProfile.firstName || !userProfile.phoneNumber) &&
    loginProvider !== 'google' &&
    loginProvider !== 'apple';

  const firstNameMissing = userProfile && !userProfile.firstName;
  const phoneMissing = userProfile && !userProfile.phoneNumber;

  // Check if any bottom sheet is open
  const isBottomSheetOpen =
    !loginReducer.userDetails?.emailVerified ||
    showSaveInfoSheet ||
    (props.showBottomSheet && props.bottomSheetTitle);

  React.useEffect(() => {
    if (loginReducer.userDetails?.accessToken) {
      dispatch(getLoggedinUserDetails());
    }
  }, [loginReducer, dispatch]);

  // React.useEffect(() => {
  //    console.log(loggedInUser);
  // }, [loggedInUser]);

  useFocusEffect(
    React.useCallback(() => {
      const getLoggedInProvider = async () => {
        const provider = await AsyncStorage.getItem('loginProvider');
        if (provider) {
          setLoginProvider(provider);
        }
      };
      getLoggedInProvider();
    }, []),
  );

  useFocusEffect(
    React.useCallback(() => {
      if (!loginReducer.userDetails) {
        navigation.navigate('Login');
        // setLogoutModal(false);
      }
    }, [loginReducer]),
  );

  return (
    <SafeAreaView
      testID={props.testID}
      style={[
        styles.container,
        bottomTabs.includes(route?.name)
          ? {paddingBottom: verticalScale(80)}
          : {paddingBottom: verticalScale(5)},
      ]}>
      <Image
        source={require('../../../assets/images/contentbg.jpg')}
        style={[styles.image, StyleSheet.absoluteFill]}
      />
      <LinearGradient
        colors={Colors.contentGradient}
        style={[styles.image, StyleSheet.absoluteFill]}
      />
      <Header headerText={props.headerText} onBackPress={props.onBackPress} />

      <KeyboardAwareScrollView
        testID="render-content"
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: keyboardOpen
            ? 30
            : bottomTabs.includes(route.name) && !props.bottomButtonLabel
            ? 100
            : props.bottomButtonLabel
            ? 150
            : 80,
        }}
        enableOnAndroid={true}
        extraScrollHeight={100}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled={false}
        showsVerticalScrollIndicator={false}
        style={{
          flex: 1,
          // backgroundColor: 'yellow',
          paddingHorizontal: props.containerPadding
            ? props.containerPadding
            : 20,
        }}>
        {props.children}
      </KeyboardAwareScrollView>

      {/* Banner Ad - Fixed at bottom */}
      {!keyboardOpen && !isBottomSheetOpen && (
        <View
          pointerEvents="box-none"
          style={[
            styles.bannerAdContainer,
            {
              paddingHorizontal: props.containerPadding
                ? props.containerPadding
                : 20,
            },
            bottomTabs.includes(route.name) && !props.bottomButtonLabel
              ? styles.bannerAdWithBottomTab
              : props.bottomButtonLabel
              ? styles.bannerAdWithBottomButton
              : styles.bannerAdDefault,
          ]}>
          <View pointerEvents="auto" style={styles.bannerAdWrapper}>
            <BannerAdComponent
              adUnitId={adUnits.dashboardBanner}
              containerStyle={styles.bannerAdComponentStyle}
            />
          </View>
        </View>
      )}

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
          style={styles.bottomButton}
          textStyle={Fonts.mediumFontSize}
        />
      ) : null}

      {!loginReducer.userDetails?.emailVerified ? (
        <BottomSheet
          keyboardAware={true}
          open
          height={verticalScale(350)}
          title="Verfiy your email">
          <VerifyEmail />
        </BottomSheet>
      ) : showSaveInfoSheet ? (
        <BottomSheet
          open={true}
          keyboardAware={true}
          height={firstNameMissing ? verticalScale(480) : verticalScale(280)}
          title="Save your profile details">
          <SavePersonalInfo />
        </BottomSheet>
      ) : props.showBottomSheet && props.bottomSheetTitle ? (
        <BottomSheet
          testID="sheet-text"
          open={props.showBottomSheet}
          onClose={props.onCloseBottomSheet}
          height={props.bottomSheetHeight}
          keyboardAware={true}
          title={props.bottomSheetTitle}>
          {props.bottomSheetContent}
        </BottomSheet>
      ) : null}
    </SafeAreaView>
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
      //backgroundColor:"red",
      paddingTop: isPlatformIos() ? 0 : 20,
      position: 'relative',
    },
    image: {
      ...Layout.screenWidth,
      height: Layout.screenHeight.height / 2,
    },
    bottomButton: {
      borderRadius: 100,
      marginHorizontal: scale(16),
      marginBottom: verticalScale(16),
    },
    bannerAdContainer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: 'transparent',
      zIndex: 0, // Lower than bottom sheet (zIndex: 200/1001)
      elevation: 0, // Android: ensure banner stays below bottom sheet (elevation: 200/1001)
    },
    bannerAdWrapper: {
      zIndex: 0,
      elevation: 0, // Android: ensure wrapper stays below bottom sheet
    },
    bannerAdComponentStyle: {
      zIndex: 0,
      elevation: 0, // Android: ensure banner component stays below bottom sheet
    },
    bannerAdWithBottomTab: {
      bottom: verticalScale(80),
    },
    bannerAdWithBottomButton: {
      bottom: verticalScale(70),
    },
    bannerAdDefault: {
      bottom: verticalScale(5),
    },
  });

export default Content;
