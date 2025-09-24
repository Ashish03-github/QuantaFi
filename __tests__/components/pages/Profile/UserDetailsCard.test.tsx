import { fireEvent, render } from "@testing-library/react-native";
import { UserDetailsCard } from "../../../../source/components/pages/Profile";
import { Provider } from "react-redux";
import { createMockStore } from "../../../__mocks__/mockStore";
import React from "react";
import { inputPhoneMasking } from "../../../../source/utils/validations";

const mockSetCurrentBottomSheet = jest.fn();

const wrapper = (children: React.ReactNode, preloadedState = {}) => {
  const store = createMockStore(preloadedState);
  return render(<Provider store={store}>{children}</Provider>);
};

describe("UserDetailsCard", () => {
  const userProfile = {
    firstName: "Test",
    lastName: "User",
    email: "test@example.com",
    phoneNumber: "9876543210",
  };

  const defaultReduxState = {
    loggedInUser: {
      user: {
        userProfile,
      },
    },
  };

  it("should show loading when fetching data", () => {
    const { getByTestId } = wrapper(
      <UserDetailsCard loading={true} setCurrentBottomSheet={mockSetCurrentBottomSheet} />,
      defaultReduxState
    );
    expect(getByTestId("skeleton-loader")).toBeTruthy();
  });

  it("should render user details card with name, email, and phone", () => {
    const { getByTestId } = wrapper(
      <UserDetailsCard loading={false} setCurrentBottomSheet={mockSetCurrentBottomSheet} />,
      defaultReduxState
    );

    expect(getByTestId("user-details-card")).toBeTruthy();
    expect(getByTestId("user-name").props.children).toBe("Test User");
    expect(getByTestId("user-email").props.children).toBe("test@example.com");
    expect(getByTestId("user-phone").props.children).toBe(inputPhoneMasking("9876543210"));
  });

  it("should call setCurrentBottomSheet with 'edit' when edit button is pressed", () => {
    const { getByTestId } = wrapper(
      <UserDetailsCard loading={false} setCurrentBottomSheet={mockSetCurrentBottomSheet} />,
      defaultReduxState
    );

    fireEvent.press(getByTestId("edit-btn"));
    expect(mockSetCurrentBottomSheet).toHaveBeenCalledWith("edit");
  });
});
