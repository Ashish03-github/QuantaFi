import React from 'react';
import { Logoutsheet, Deletesheet, UpdateUserInfo } from './index';
import SingleDatePicker from '../../common/SingleDatePicker';
import { scale } from '../../../theme/scale';
import { BottomSheetType } from '../../../screens/MyProfile';

interface Props {
  currentBottomSheet: string;
  state: any;
  setState: any;
  initialState: any;
  setIsFormValid: React.Dispatch<React.SetStateAction<boolean>>;
  setCurrentBottomSheet: React.Dispatch<React.SetStateAction<BottomSheetType>>;
  handleSubmitProfileDetails: () => void;
  handleDeleteAccountPress: () => void;
}

const ProfileCombinedSheet = ({
  currentBottomSheet,
  state,
  setState,
  initialState,
  setIsFormValid,
  setCurrentBottomSheet,
  handleSubmitProfileDetails,
  handleDeleteAccountPress,
}: Props) => {
  switch (currentBottomSheet) {
    case 'edit':
      return {
        text: 'Edit your profile details',
        content: (
          <UpdateUserInfo
            state={state}
            setState={setState}
            initialState={initialState}
            setIsFormValid={setIsFormValid}
            setCurrentBottomSheet={setCurrentBottomSheet}
            handleSubmitProfileDetails={handleSubmitProfileDetails}
          />
        ),
        contentHeight:
          state.fname.error || state.lname.error || state.dob.error ? 550 : 450,
      };
    case 'delete':
      return {
        text: 'Delete account from QuantaFi?',
        content: (
          <Deletesheet
            setState={setState}
            initialState={initialState}
            onPress={handleDeleteAccountPress}
            setIsFormValid={setIsFormValid}
            setCurrentBottomSheet={setCurrentBottomSheet}
          />
        ),
        contentHeight: scale(210),
      };
    case 'logout':
      return {
        text: 'Log out from QuantaFi?',
        content: (
          <Logoutsheet
            setState={setState}
            initialState={initialState}
            setIsFormValid={setIsFormValid}
            setCurrentBottomSheet={setCurrentBottomSheet}
          />
        ),
        contentHeight: scale(167),
      };
    case 'calendar':
      return {
        text: 'Select date of birth',
        handleClose: () => setCurrentBottomSheet('edit'),
        content: (
          <SingleDatePicker
            maxDate={Date.now()}
            allowRangeSelection={false}
            handleSubmit={date => {
              setState((prev:any) => ({
                ...prev,
                dob: { value: date, error: '' },
              }));
              setCurrentBottomSheet('edit');
            }}
          />
        ),
        contentHeight: 500,
      };
    default:
      return { text: '', content: <></>, contentHeight: 0 };
  }
};

export default ProfileCombinedSheet;
