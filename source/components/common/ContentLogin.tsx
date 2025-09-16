import {ImageBackground, StyleSheet, ScrollView, Platform} from 'react-native';
import React from 'react';
import type {PropsWithChildren} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../navigation';
import {useSelector} from 'react-redux';
import {RootState} from '../../redux/store';
import {useTheme} from '../../hooks';
import {ThemeLayout} from '../../theme/theme.type';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

type ContentLoginProps = PropsWithChildren<{}>;

const ContentLogin: React.FC<ContentLoginProps> = props => {
  const {Colors, Layout} = useTheme();
  const styles = React.useMemo(() => stylesFn(Layout), [Layout]);

  const navigation = useNavigation<DrawerNavigation>();
  const loginReducer = useSelector((state: RootState) => state.loginReducer);
  // const loggedInUser = useSelector((state: RootState) => state.loggedInUser);

  // React.useEffect(() => {
  //   console.log(loggedInUser);
  // }, [loggedInUser]);

  useFocusEffect(
    React.useCallback(() => {
      if (loginReducer.userDetails?.success) {
        navigation.navigate(
          loginReducer.userDetails.newUser ||
            !loginReducer.userDetails.emailVerified
            ? 'SetupBudget'
            : 'Home',
        );
      }
    }, [loginReducer]),
  );

  return (
    <ImageBackground
      source={require('../../../assets/images/preauth_bg.png')}
      style={styles.container}>
      <LinearGradient
        colors={Colors.preAuthGradient}
        style={[styles.loginContainer]}>
        <KeyboardAwareScrollView
          //enableOnAndroid={true}
          enableAutomaticScroll={true}
          extraScrollHeight={Platform.OS === 'ios' ? 80 : 50}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            ...Layout.fill,
            ...Layout.alignItemsCenter,
            ...Layout.justifyContentEnd,
          }}>
          {props.children}
        </KeyboardAwareScrollView>
      </LinearGradient>
    </ImageBackground>
  );
};

const stylesFn = (Layout: ThemeLayout) =>
  StyleSheet.create({
    container: {
      ...Layout.fullWidth,
      ...Layout.fullHeight,
    },
    loginContainer: {
      ...Layout.fill,
      paddingBottom: Platform.OS === 'ios' ? 0 : 16,
      paddingHorizontal: Platform.OS === 'ios' ? 0 : 16,
    },
    loginContainerInside: {
      ...Layout.fill,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentEnd,
    },
  });

export default ContentLogin;
