import React from 'react';
import {View, ScrollView} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Content} from '../../../components/common';
import ExpandableCard from '../../../components/common/ExpandableCard';
import {LogoutIcon, UserIcon} from '../../../../assets/icons';
import {
  ProfileCombinedSheet,
  ServiceSectionSkeleton,
  useProfileStyle,
  UserDetailsCard,
} from '../components/page';
import NotificationPreferenceExpandableCard from '../components/page/NotificationPreferenceExpandableCard';
import SecurityPreferenceExpandableCard from '../components/page/SecurityPreferenceExpandableCard';
import ChangePasswordExpandableCard from '../components/page/ChangePasswordExpandableCard';
import FingerprintExpandableCard from '../components/page/FingerprintExpandableCard';
import {
  useDeleteMyAccount,
  useSaveProfileInfo,
  useUpdatePassword,
} from '../hooks';
import {useTheme} from '../../../hooks';
import {logoutUser} from '../../../redux/reducers/login/index.action';
import {
  checkAndValidatePassword,
  inputPhoneMasking,
  unMasking,
  validateEditProfileForm,
  validateOnlyChacters,
} from '../../../utils/validations';
import {resetLoggedInData} from '../../../redux/reducers/user';
import {RootState} from '../../../redux/store';
import {getLoggedinUserDetails} from '../../../redux/reducers/user/index.actions';
import {signOut} from '../../../utils/helper';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';
import {getCrashlytics} from '@react-native-firebase/crashlytics';

import {BottomSheetType, IProfileState} from '../types';

const MyProfile = () => {
  const {Colors} = useTheme();
  const {styles} = useProfileStyle();
  const dispatch = useDispatch();

  const initialState: IProfileState = {
    fname: {value: '', error: ''},
    lname: {value: '', error: ''},
    phone: {value: '', error: ''},
  };

  const [state, setState] = React.useState<IProfileState>(initialState);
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
    CrashReporter.setScreen('MyProfile');
    CrashReporter.logEvent('Opened MyProfile screen', {
      userId: loggedInUser.user?.userProfile._id,
      email: loggedInUser.user?.userProfile.email,
    });
  }, []);

  React.useEffect(() => {
    if (
      currentBottomSheet === 'edit' &&
      !loggedInUser.loading &&
      loggedInUser.user?.userProfile
    ) {
      setState({
        fname: {
          value: validateOnlyChacters(
            loggedInUser.user.userProfile.firstName || '',
          ),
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
      try {
        const response = await saveProfileInfo(payload);
        if (response?.success) {
          CrashReporter.logEvent('Profile updated successfully', {
            userId: loggedInUser.user?.userProfile._id,
            email: loggedInUser.user?.userProfile.email,
          });
          dispatch(getLoggedinUserDetails());
          setState(initialState);
          setCurrentBottomSheet('');
        }
      } catch (error) {
        CrashReporter.reportApiFailure('saveProfileInfo', error, {
          screen: 'MyProfile',
          reason: 'Failed while saving profile info',
          method: 'POST',
          userId: loggedInUser.user?.userProfile._id,
          email: loggedInUser.user?.userProfile.email,
          data: payload,
        });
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
      try {
        const {isPasswordChanged} = await updatePassword(payload);
        if (isPasswordChanged) {
          CrashReporter.logEvent('Password changed successfully', {
            userId: loggedInUser.user?.userProfile._id,
            email: loggedInUser.user?.userProfile.email,
          });
          await signOut();
          dispatch(logoutUser());
          dispatch(resetLoggedInData());
        }
      } catch (error) {
        CrashReporter.reportApiFailure('updatePassword', error, {
          screen: 'MyProfile',
          reason: 'Failed while updating password',
          method: 'POST',
          userId: loggedInUser.user?.userProfile._id,
          email: loggedInUser.user?.userProfile.email,
        });
      }
    }
  };

  const handleDeleteAccountPress = async () => {
    try {
      const {isDeleted} = await deleteMyAccount();
      if (isDeleted) {
        CrashReporter.logEvent('Account deleted successfully', {
          userId: loggedInUser.user?.userProfile._id,
          email: loggedInUser.user?.userProfile.email,
        });
        await signOut();
        dispatch(logoutUser());
        dispatch(resetLoggedInData());
      }
    } catch (error) {
      CrashReporter.reportApiFailure('deleteMyAccount', error, {
        screen: 'MyProfile',
        reason: 'Failed while deleting account',
        method: 'DELETE',
        userId: loggedInUser.user?.userProfile._id,
        email: loggedInUser.user?.userProfile.email,
      });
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
      <View style={{flex: 1}}>
        <UserDetailsCard
          setCurrentBottomSheet={setCurrentBottomSheet}
          loading={loggedInUser.loading || saveProfileLoading}
        />

        {!loggedInUser.loading ? (
          <View style={styles.profileServicesDetailsContainer}>
            {/* Notification */}
            <NotificationPreferenceExpandableCard />

            {/* Security */}
            <SecurityPreferenceExpandableCard />

            {/* Password change */}
            <ChangePasswordExpandableCard
              password={password}
              setPassword={setPassword}
              onPress={updateUserPassword}
            />

            {/* Log out */}
            <ExpandableCard
              header="Logout"
              isExpandable={false}
              onPress={() => {
                CrashReporter.logEvent('Logout pressed', {
                  userId: loggedInUser.user?.userProfile._id,
                  email: loggedInUser.user?.userProfile.email,
                });
                setCurrentBottomSheet('logout');
              }}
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
      </View>
    </Content>
  );
};

export default MyProfile;
