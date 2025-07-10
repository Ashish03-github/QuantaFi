import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import useProfileStyle from './useProfileStyle';
import {UserIcon} from '../../../../assets/icons';
import {btnOpacity} from '../../../theme/variables';
import UserDetailsCardSkeleton from './UserDetailsCardSkeleton';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/store';
import {inputPhoneMasking, validateOnlyChacters} from '../../../utils/validations';

interface IUserDetailsCard {
  loading: boolean;
  setCurrentBottomSheet: React.Dispatch<
    React.SetStateAction<'' | 'edit' | 'logout' | 'delete' | 'calendar'>
  >;
}
const UserDetailsCard = ({
  loading,
  setCurrentBottomSheet,
}: IUserDetailsCard) => {
  const {styles} = useProfileStyle();
  const loggedInUser = useSelector((state: RootState) => state.loggedInUser);

  return (
    <>
      {!loading ? (
        <View testID='user-details-card' style={styles.userDetailsContainer}>
          <View style={styles.userIconContainer}>
            <UserIcon height={44} color="#88E1FA" />
          </View>

          <Text
            testID='user-name'
            style={
              styles.usernameText
            }>{validateOnlyChacters(`${loggedInUser.user?.userProfile.firstName} ${loggedInUser.user?.userProfile.lastName}`)}</Text>
          <Text testID='user-email' style={styles.emailText}>
            {loggedInUser.user?.userProfile.email}
          </Text>
          <Text testID='user-phone' style={styles.emailText}>
            {inputPhoneMasking(
              loggedInUser.user?.userProfile.phoneNumber || '',
            )}
          </Text>

          <TouchableOpacity
            testID='edit-btn'
            style={styles.editButton}
            activeOpacity={btnOpacity}
            onPress={() => {
              setCurrentBottomSheet('edit');
            }}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <UserDetailsCardSkeleton />
      )}
    </>
  );
};

export default UserDetailsCard;
