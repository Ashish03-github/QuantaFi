import React from 'react';
import { render } from '@testing-library/react-native';
import ProfileCombinedSheet from '../../../../source/components/pages/Profile/ProfileCombinedSheet';
import { IState } from '../../../../source/screens/MyProfile';
import { useTheme } from '../../../../source/hooks';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';

jest.mock('../../../../source/hooks',()=>({
    useTheme:()=>({
        Colors:{},
        Fonts:{},
        Layout:{
            screenWidth:{
                width:370,
            },
        },
    }),
}));

const wrapper = (children:React.ReactNode) => {
    const store = createMockStore();
    return render(
        <Provider store={store}>
            { children }
        </Provider>
    );
};

describe('ProfileCombinedSheet', () => {
  const mockSetState = jest.fn();
  const mockSetCurrentBottomSheet = jest.fn();
  const mockHandleSubmitProfileDetails = jest.fn();
  const mockHandleDeleteAccountPress = jest.fn();

  const initialState: IState = {
    fname: { value: '', error: '' },
    lname: { value: '', error: '' },
    phone: { value: '', error: '' },
    // dob: { value: '', error: '' },
  };

  const commonProps = {
    state: initialState,
    initialState,
    setState: mockSetState,
    setCurrentBottomSheet: mockSetCurrentBottomSheet,
    handleSubmitProfileDetails: mockHandleSubmitProfileDetails,
    handleDeleteAccountPress: mockHandleDeleteAccountPress,
  };

  it('renders UpdateUserInfo content with testID', () => {
    const { content } = ProfileCombinedSheet({
      currentBottomSheet: 'edit',
      ...commonProps,
    });

    const { getByTestId } = wrapper(content);
    expect(getByTestId('input-first-name')).toBeTruthy();
    expect(getByTestId('input-last-name')).toBeTruthy();
    expect(getByTestId('input-phone')).toBeTruthy();
    expect(getByTestId('btn-save')).toBeTruthy();
    expect(getByTestId('btn-cancel')).toBeTruthy();
  });

  it('renders Deletesheet content', () => {
    const { content } = ProfileCombinedSheet({
      currentBottomSheet: 'delete',
      ...commonProps,
    });

    const { getByTestId } = wrapper(content);
    expect(getByTestId('btn-confirm-delete')).toBeTruthy();
    expect(getByTestId('btn-cancel-delete')).toBeTruthy();
  });

  it('renders Logoutsheet content', () => {
    const { content } = ProfileCombinedSheet({
      currentBottomSheet: 'logout',
      ...commonProps,
    });

    const { getByTestId } = wrapper(content);
    expect(getByTestId('logout-button')).toBeTruthy();
    expect(getByTestId('cancel-button')).toBeTruthy();
  });

  it('renders empty fragment for unknown bottom sheet', () => {
    const { content } = ProfileCombinedSheet({
      currentBottomSheet: '',
      ...commonProps,
    });

    const { toJSON } = wrapper(content);
    expect(toJSON()).toBeNull(); // <></> fragment renders nothing
  });
});
