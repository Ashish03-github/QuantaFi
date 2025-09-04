import React, { useCallback } from 'react';
import { MonthlyBudgetData } from '../../types';
import { useGetBudgetVsExpenses } from '../../hooks';
import CrashReporter from '../../../../utils/Crashlytics/CrashReporter';

interface CardData extends MonthlyBudgetData {
    color: string;
}

const useMonthlyBudgetAndExpensesListController = () => {
    const [refreshing, setRefreshing] = React.useState(false);
    const [listData, setListData] = React.useState<CardData[]>([]);
    const { getBudgetVsExpenses, budgetVsExpensesData } = useGetBudgetVsExpenses();

    const generateColoredList = useCallback((data: MonthlyBudgetData[]) => {
        try {
            CrashReporter.logEvent("Generating colored list", { count: data.length });

            const colors = ['#006D32', '#B84B38', '#002C38'];

            return data.map(item => {
                let color = colors[0];

                if (item.totalExpenses > item.totalBudget) {
                    color = colors[1];
                } else if (item.totalExpenses === item.totalBudget) {
                    color = colors[2];
                }

                return {
                    ...item,
                    color,
                };
            });
        } catch (error) {
            CrashReporter.reportScreenError("MonthlyBudgetAndExpensesList", error, {
                reason: "generateColoredList failed",
            });
            return [];
        }
    }, []);

    const refreshData = useCallback(async () => {
        setRefreshing(true);
        CrashReporter.logEvent("Refreshing budget vs expenses data");

        try {
            await getBudgetVsExpenses();
            CrashReporter.logEvent("Budget vs expenses data refresh completed");
        } catch (error) {
            CrashReporter.reportApiFailure("getBudgetVsExpenses", error, {
                screen: "MonthlyBudgetAndExpensesList",
                reason: "Failed while refreshing",
                method: "GET",
                url: "/budget-vs-expenses",
            });
        } finally {
            setRefreshing(false);
        }
    }, [getBudgetVsExpenses]);


    React.useEffect(() => {
        // console.log("Refreshing")
        CrashReporter.logEvent("MonthlyBudgetAndExpensesList mounted");
        refreshData();
        return () => {
            CrashReporter.logEvent("MonthlyBudgetAndExpensesList unmounted");
        };
    }, []);

    React.useEffect(() => {
        if (budgetVsExpensesData?.length > 0) {
            CrashReporter.logEvent("Budget data received", {
                count: budgetVsExpensesData.length,
            });

            const coloredData = generateColoredList(budgetVsExpensesData);
            setListData(coloredData);
        } else {
            CrashReporter.logEvent("No budget data available");
        }
    }, [budgetVsExpensesData, generateColoredList]);

    return {
        refreshing,
        setRefreshing,
        listData,
        setListData,
        refreshData,
        getBudgetVsExpenses,
        budgetVsExpensesData,
        generateColoredList,
    };
};

export default useMonthlyBudgetAndExpensesListController;
