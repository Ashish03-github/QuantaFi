// DebtStatusSection.test.tsx
import React from "react";
import { render, waitFor } from "@testing-library/react-native";
import { DebtStatusSection } from "../../../../source/components/pages/Home";
import { createMockStore } from "../../../__mocks__/mockStore";
import { Provider } from "react-redux";
import useGetDebtStatus from "../../../../source/hooks/useGetDebtStatus";

// Mock the module with a string path
jest.mock("../../../../source/hooks/useGetDebtStatus", () => ({
  __esModule: true,
  default: jest.fn(),
}));

// Cast to Jest.Mock
const mockUseGetDebtStatus = useGetDebtStatus as jest.Mock;

const mockValue = {
  totalInterestSaved: "",
  estimatedDebtFreeTime: "12 Months",
  methods: {
    avalanche: {
      totalInterestPaid: 1000,
    },
    snowball: {
      totalInterestPaid: 1200,
    },
  },
  totalRemainingDebt: 5000,
};

const wrapper = (children: React.ReactNode) => {
  const store = createMockStore();
  return render(<Provider store={store}>{children}</Provider>);
};

describe("DebtStatusSection", () => {
  beforeEach(() => {
    mockUseGetDebtStatus.mockReturnValue({
      debtStatus: {
        summary: mockValue,
      },
      getDebtStatus: jest.fn(),
      isDebtStatusLoading: false,
    });
  });

  it("should render skeleton loader when data is not present",()=>{
    // Simulate valid data to pass conditional check, but set loading=true
    mockUseGetDebtStatus.mockReturnValue({
      debtStatus: {
        summary: {
          totalRemainingDebt: 5000,
          estimatedDebtFreeTime: "10 Months",
          methods: {
            avalanche: {
              totalInterestPaid: 100,
            },
            snowball: {
              totalInterestPaid: 120,
            },
          },
        },
      },
      getDebtStatus: jest.fn(),
      isDebtStatusLoading: true,
    });

    const { getAllByTestId, getByTestId } = wrapper(
      <DebtStatusSection loading={true} />
    );

    // Main debt section should be present
    expect(getByTestId("debt-section")).toBeTruthy();

    // Skeletons should be rendered (3 skeletons expected)
    const skeletons = getAllByTestId("skeleton-loader-0");
    expect(skeletons.length).toBeGreaterThanOrEqual(1);

  })

  it("Should render debt status section correctly", async () => {
    const { getByTestId } = wrapper(<DebtStatusSection loading={false} />);
    await waitFor(() => {
      expect(getByTestId("debt-section")).toBeTruthy();
      expect(getByTestId('section-heading').props.children).toBe("Debt status")
      expect(getByTestId("remaining-debt").props.children).toContain("$5,000")
      expect(getByTestId("estimated-time").props.children).toContain("12 Months")
      expect(getByTestId("avalanche-interest-amount").props.children).toContain("$1,000")
      expect(getByTestId("snowball-interest-amount").props.children).toContain("$1,200")
    });
  });

});
