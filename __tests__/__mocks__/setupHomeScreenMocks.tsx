import React from "react";
import { View } from "react-native";

// ✅ Direct static mocks (no loop or variable capture)
jest.mock("../../../source/components/pages/Home/Welcome", () => ({
  __esModule: true,
  default: ({ children }: { children?: React.ReactNode }) => (
    <View testID="welcome-section">{children}</View>
  ),
}));

jest.mock("../../../source/components/pages/Home/MonthlyBudgetAndExpensesList", () => ({
  __esModule: true,
  default: ({ children }: { children?: React.ReactNode }) => (
    <View testID="monthly-budget-and-expeses-list">{children}</View>
  ),
}));

jest.mock("../../../source/components/pages/Home/DebtStatusSection", () => ({
  __esModule: true,
  default: ({ children }: { children?: React.ReactNode }) => (
    <View testID="debt-section">{children}</View>
  ),
}));

jest.mock("../../../source/components/pages/Home/UpcomingBillSection", () => ({
  __esModule: true,
  default: ({ children }: { children?: React.ReactNode }) => (
    <View testID="upcoming-bill-section">{children}</View>
  ),
}));

jest.mock("../../../source/components/pages/Home/RecentExpensesSection", () => ({
  __esModule: true,
  default: ({ children }: { children?: React.ReactNode }) => (
    <View testID="recent-expense-section">{children}</View>
  ),
}));

// ✅ Static null mocks
["SavePersonalInfo", "Header", "BottomTab", "Button"].forEach((component) => {
  jest.mock(`../../../source/components/common/${component}`, () => ({
    __esModule: true,
    default: () => null,
  }));
});

// ✅ Other common mocks
jest.mock("../../../source/components/common/Content", () => ({
  __esModule: true,
  default: ({ children, testID }: { children: React.ReactNode; testID?: string }) => (
    <View testID={testID}>{children}</View>
  ),
}));

jest.mock("../../../source/components/common/BottomSheet", () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

jest.mock("../../../source/hooks", () => ({
  __esModule: true,
  useGetProfileInfo: () => ({ isProfileLoading: false }),
  useGetBudgetSummary: () => ({
    isBudgetSummaryLoading: false,
    budgetSummary: [{ id: "1", amount: 5000 }],
  }),
  useGetNextUpcomingBills: () => ({
    isComingBillLoading: false,
    upcomingBills: [{ id: "bill1", dueDate: "2025-06-20" }],
  }),
  useGetRecentExpenses: () => ({
    isRecentExpenseLoading: false,
    recentExpenses: [{ id: "exp1", amount: 200 }],
  }),
  useGetBudgetVsExpenses: () => ({
    isBudgetVsExpensesLoading: false,
    budgetVsExpenses: [],
  }),
  useGetDebtStatus: () => ({
    isDebtStatusLoading: false,
    debtStatus: { total: 1000 },
  }),
  useKeyboard: () => ({ keyboardOpen: false }),
  useTheme: () => ({
    Layout: { screenHeight: { height: 500 } },
    Colors: {},
    Fonts: {},
  }),
}));
