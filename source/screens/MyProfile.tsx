import React from 'react';
import {View, ScrollView} from 'react-native';
import {useDispatch} from 'react-redux';

import {SCREEN_HEIGHT} from '../theme/layout';
import {scale} from '../theme/scale';
import {Content} from '../components/common';
import ExpandableCard from '../components/common/ExpandableCard';
import {LogoutIcon, UserIcon} from '../../assets/icons';
import {
  Deletesheet,
  Logoutsheet,
  ProfileCombinedSheet,
  ServiceSectionSkeleton,
  UpdateUserInfo,
  useProfileStyle,
  UserDetailsCard,
} from '../components/pages/Profile';
import NotificationPreferenceExpandableCard from '../components/pages/Profile/NotificationPreferenceExpandableCard';
import ChangePasswordExpandableCard from '../components/pages/Profile/ChangePasswordExpandableCard';

import {
  useDeleteMyAccount,
  useGetProfileInfo,
  useSaveProfileInfo,
  useTheme,
} from '../hooks';
import useUpdatePassword from '../hooks/useUpdatePassword';
import {logoutUser} from '../redux/reducers/login/index.action';
import {
  checkAndValidatePassword,
  validateEditProfileForm,
} from '../utils/validations';
import {resetLoggedInData} from '../redux/reducers/user';

export type BottomSheetType = '' | 'delete' | 'logout' | 'edit' | 'calendar';

const MyProfile = () => {
  const {Colors} = useTheme();
  const {styles} = useProfileStyle();
  const dispatch = useDispatch();

  // Hooks
  const {updatePassword} = useUpdatePassword();
  const {deleteMyAccount} = useDeleteMyAccount();
  const {saveProfileInfo, saveProfileLoading} = useSaveProfileInfo();
  const {profileInfo, isProfileLoading, getProfileInfo} = useGetProfileInfo();

  React.useEffect(() => {
    getProfileInfo();
  }, [saveProfileLoading]);

  // States
  const [isFormValid, setIsFormValid] = React.useState(true);

  const initialState = {
    fname: {value: '', error: ''},
    lname: {value: '', error: ''},
    phone: {value: '', error: ''},
    dob: {value: '', error: ''},
  };

  const [state, setState] = React.useState(initialState);
  const [password, setPassword] = React.useState({
    current_pass: {value: '', error: ''},
    new_pass: {value: '', error: ''},
  });

  const [currentBottomSheet, setCurrentBottomSheet] =
    React.useState<BottomSheetType>('');

  // Handlers
  const handleSubmitProfileDetails = async () => {
    const {isValid, newState} = validateEditProfileForm(state);
    setIsFormValid(isValid);
    setState(newState);

    if (isValid) {
      const payload = {
        firstName: state.fname.value,
        lastName: state.lname.value,
        dob: state.dob.value,
      };
      const response = await saveProfileInfo(payload);
      if (response?.success) {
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
    setIsFormValid,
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
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{height: SCREEN_HEIGHT - scale(180)}}>
        <UserDetailsCard
          setState={setState}
          setCurrentBottomSheet={setCurrentBottomSheet}
          loading={isProfileLoading || saveProfileLoading}
        />

        {!isProfileLoading ? (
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
      </ScrollView>
    </Content>
  );
};

export default MyProfile;
