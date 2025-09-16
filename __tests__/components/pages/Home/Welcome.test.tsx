import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import {useNavigation} from '@react-navigation/native';
import {Provider, useSelector} from 'react-redux';
import { Welcome } from '../../../../source/components/pages/Home';
import { createMockStore } from '../../../__mocks__/mockStore';


jest.mock('../../../../source/components/pages/Home/useDashboardStyle', () => () => ({
  styles: {
    welcomeSection: {},
    nameContainer: {},
    welcomeText: {},
    nameText: {},
    trendIndicatiorContainer: {},
    trendIndicatior: {},
    trendIndicatorText: {},
  },
}));

// Mock Redux and Navigation
jest.mock('react-redux', () => ({
  useSelector: jest.fn(),
}));

jest.mock('@react-navigation/native', () => ({
  useNavigation: jest.fn(),
}));

const wrapper = (component:React.ReactNode) =>{
  const store = createMockStore();
  return render(
    <Provider store={store}>
        {component}
    </Provider>
  );
};


describe('Welcome Component', () => {
    const mockNavigate = jest.fn();

    // redux with value
    beforeEach(() => {
        (useSelector as unknown as jest.Mock).mockImplementation((selectorFn) =>
            selectorFn({
                loggedInUser: {
                user: {
                    userProfile: {
                    firstName: 'Test',
                    lastName: 'User',
                    },
                },
                },
            })
        );

        (useNavigation as jest.Mock).mockReturnValue({
            navigate: mockNavigate,
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('renders welcome text and user full name', () => {
        const { getByText, getByTestId } = render(<Welcome />);
        const welcomeSection = getByTestId('welcome-section');
        expect(welcomeSection).toBeTruthy();

        const userName = getByTestId('user-name');
        expect(userName).toBeTruthy();
        expect(getByText('Test User')).toBeTruthy();
    });

    it('navigates to Reporting screen when trend button is pressed', () => {
        const { getByText, getByTestId } = render(<Welcome />);
        const trendButton = getByTestId('trends-reporting-btn');
        fireEvent.press(trendButton);
        expect(mockNavigate).toHaveBeenCalledWith('Reporting');
    });
});
