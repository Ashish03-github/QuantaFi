import React from 'react';
import {Logoutsheet, Deletesheet, UpdateUserInfo} from './index';
import {scale, verticalScale} from '../../../../theme/scale';
import {BottomSheetType, IProfileState} from '../../types';

interface Props {
  currentBottomSheet: string;
  state: IProfileState;
  setState: React.Dispatch<React.SetStateAction<IProfileState>>;
  initialState: IProfileState;
  setCurrentBottomSheet: React.Dispatch<React.SetStateAction<BottomSheetType>>;
  handleSubmitProfileDetails: () => void;
  handleDeleteAccountPress: () => void;
}

const ProfileCombinedSheet = ({
  currentBottomSheet,
  state,
  setState,
  initialState,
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
            setCurrentBottomSheet={setCurrentBottomSheet}
            handleSubmitProfileDetails={handleSubmitProfileDetails}
          />
        ),
        contentHeight:
          state.fname.error || state.lname.error || state.phone.error
            ? verticalScale(560)
            : verticalScale(460),
      };
    case 'delete':
      return {
        text: 'Delete account from QuantaFi?',
        content: (
          <Deletesheet
            setState={setState}
            initialState={initialState}
            onPress={handleDeleteAccountPress}
            setCurrentBottomSheet={setCurrentBottomSheet}
          />
        ),
        contentHeight: scale(220),
      };
    case 'logout':
      return {
        text: 'Log out from QuantaFi?',
        content: (
          <Logoutsheet
            setState={setState}
            initialState={initialState}
            setCurrentBottomSheet={setCurrentBottomSheet}
          />
        ),
        contentHeight: scale(167),
      };
    default:
      return {text: '', content: <></>, contentHeight: 0, handleClose:()=>setCurrentBottomSheet('')};
  }
};

export default ProfileCombinedSheet;
