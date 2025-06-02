import React from 'react';
import {View, ScrollView} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

import {SCREEN_HEIGHT} from '../theme/layout';
import {scale} from '../theme/scale';
import {Content} from '../components/common';
import ExpandableCard from '../components/common/ExpandableCard';
import {LogoutIcon, UserIcon} from '../../assets/icons';
import {
  ProfileCombinedSheet,
  ServiceSectionSkeleton,
  useProfileStyle,
  UserDetailsCard,
} from '../components/pages/Profile';
import NotificationPreferenceExpandableCard from '../components/pages/Profile/NotificationPreferenceExpandableCard';
import ChangePasswordExpandableCard from '../components/pages/Profile/ChangePasswordExpandableCard';

import {useDeleteMyAccount, useSaveProfileInfo, useTheme} from '../hooks';
import useUpdatePassword from '../hooks/useUpdatePassword';
import {logoutUser} from '../redux/reducers/login/index.action';
import {
  checkAndValidatePassword,
  inputPhoneMasking,
  unMasking,
  validateEditProfileForm,
} from '../utils/validations';
import {resetLoggedInData} from '../redux/reducers/user';
import {RootState} from '../redux/store';
import {getLoggedinUserDetails} from '../redux/reducers/user/index.actions';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export type BottomSheetType = '' | 'delete' | 'logout' | 'edit' | 'calendar';
export interface IState {
  fname: {value: string; error: string};
  lname: {value: string; error: string};
  phone: {value: string; error: string};
}

const MyProfile = () => {
  const {Colors} = useTheme();
  const {styles} = useProfileStyle();
  const dispatch = useDispatch();

  const initialState: IState = {
    fname: {value: '', error: ''},
    lname: {value: '', error: ''},
    phone: {value: '', error: ''},
  };

  const [state, setState] = React.useState<IState>(initialState);
  const [password, setPassword] = React.useState({
    current_pass: {value: '', error: ''},
    new_pass: {value: '', error: ''},
  });
  const [currentBottomSheet, setCurrentBottomSheet] =
    React.useState<BottomSheetType>('');

  // Hooks
  const loggedInUser = useSelector((state: RootState) => state.loggedInUser);
  const {updatePassword} = useUpdatePassword();
  const {deleteMyAccount} = useDeleteMyAccount();
  const {saveProfileInfo, saveProfileLoading} = useSaveProfileInfo();

  React.useEffect(() => {
    if (
      currentBottomSheet === 'edit' &&
      !loggedInUser.loading &&
      loggedInUser.user?.userProfile
    ) {
      setState({
        fname: {
          value: loggedInUser.user.userProfile.firstName || '',
          error: '',
        },
        lname: {value: loggedInUser.user.userProfile.lastName || '', error: ''},
        phone: {
          value: inputPhoneMasking(
            loggedInUser.user.userProfile.phoneNumber || '',
          ),
          error: '',
        },
      });
    }
  }, [currentBottomSheet, loggedInUser]);

  // Handlers
  const handleSubmitProfileDetails = async () => {
    const {isValid, newState} = validateEditProfileForm(state);
    setState(newState);

    if (isValid) {
      const payload = {
        firstName: state.fname.value,
        lastName: state.lname.value,
        phoneNumber: unMasking(state.phone.value),
      };
      const response = await saveProfileInfo(payload);
      if (response?.success) {
        dispatch(getLoggedinUserDetails());
        setState(initialState);
        setCurrentBottomSheet('');
      }
    }
  };

  const updateUserPassword = async () => {
    const {isValid, newState} = checkAndValidatePassword(password);
    setPassword(newState);
    if (isValid) {
      const payload = {
        currentPassword: password.current_pass.value,
        newPassword: password.new_pass.value,
      };
      const {isPasswordChanged} = await updatePassword(payload);
      if (isPasswordChanged) {
        dispatch(logoutUser());
        dispatch(resetLoggedInData());
      }
    }
  };

  const handleDeleteAccountPress = async () => {
    const {isDeleted} = await deleteMyAccount();
    if (isDeleted) {
      dispatch(logoutUser());
      dispatch(resetLoggedInData());
    }
  };

  // Bottom sheet content setup
  const {
    text,
    content,
    contentHeight,
    handleClose = () => setCurrentBottomSheet(''),
  } = ProfileCombinedSheet({
    currentBottomSheet,
    state,
    setState,
    initialState,
    setCurrentBottomSheet,
    handleSubmitProfileDetails,
    handleDeleteAccountPress,
  });

  return (
    <Content
      headerText="Profile & Settings"
      showBottomSheet={currentBottomSheet !== ''}
      bottomSheetTitle={text}
      bottomSheetHeight={contentHeight}
      bottomSheetContent={content}
      onCloseBottomSheet={handleClose}>
      <KeyboardAwareScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        enableOnAndroid={true}
        extraScrollHeight={100}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        style={{height: SCREEN_HEIGHT - scale(180)}}>
        <UserDetailsCard
          setCurrentBottomSheet={setCurrentBottomSheet}
          loading={loggedInUser.loading || saveProfileLoading}
        />

        {!loggedInUser.loading ? (
          <View style={styles.profileServicesDetailsContainer}>
            <NotificationPreferenceExpandableCard />
            <ChangePasswordExpandableCard
              password={password}
              setPassword={setPassword}
              onPress={updateUserPassword}
            />
            <ExpandableCard
              header="Logout"
              isExpandable={false}
              onPress={() => setCurrentBottomSheet('logout')}
              leftIcon={<LogoutIcon color="white" width={19} height={19} />}
            />
            <ExpandableCard
              isExpandable={false}
              headerColor={Colors.black}
              cardColor={Colors.lightRed}
              header="Delete my account"
              onPress={() => setCurrentBottomSheet('delete')}
              leftIcon={<UserIcon color={Colors.black} height={19} />}
            />
          </View>
        ) : (
          <ServiceSectionSkeleton />
        )}
      </KeyboardAwareScrollView>
    </Content>
  );
};

export default MyProfile;
