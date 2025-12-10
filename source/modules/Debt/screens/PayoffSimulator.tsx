import React, {useState, useEffect, useRef, useCallback} from 'react';
import {View, Text} from 'react-native';
import {useRoute, useNavigation} from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import {Content} from '../../../components/common';
import {useTheme} from '../../../hooks';
import {DrawerNavigation} from '../../../navigation';
import {Debt, PayoffSimulatorResult} from '../types';
import {formatCurrency} from '../../../utils/formattedText';
import {useDebtStyle} from '../components';
import {
  calculatePayoffSchedule,
  calculateInterestSaved,
  formatPayoffDate,
} from '../utils/payoffCalculator';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';

const PayoffSimulator = () => {
  const route = useRoute();
  const navigation = useNavigation<DrawerNavigation>();
  const {Colors} = useTheme();
  const {styles} = useDebtStyle();

  const debt = (route.params as any)?.debt as Debt | undefined;

  const [selectedPayment, setSelectedPayment] = useState(0);
  const [currentPlan, setCurrentPlan] = useState<PayoffSimulatorResult | null>(
    null,
  );
  const [optimizedPlan, setOptimizedPlan] =
    useState<PayoffSimulatorResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!debt) {
      setError('Debt information is missing');
      CrashReporter.logEvent('PayoffSimulator: Missing debt data');
      return;
    }
    if (!debt.minimumPayment || !debt.interestRate || !debt.initialAmount) {
      setError('Invalid debt information');
      CrashReporter.logEvent('PayoffSimulator: Invalid debt data', {
        hasMinimumPayment: !!debt.minimumPayment,
        hasInterestRate: !!debt.interestRate,
        hasInitialAmount: !!debt.initialAmount,
      });
      return;
    }

    try {
      const initialPayment = debt.minimumPayment;
      setSelectedPayment(initialPayment);

      const startDate = debt.dueDate ? new Date(debt.dueDate) : new Date();
      const currentResult = calculatePayoffSchedule(
        debt.initialAmount,
        debt.interestRate / 100,
        debt.minimumPayment,
        startDate,
      );
      setCurrentPlan(currentResult);

      const optimizedResult = calculatePayoffSchedule(
        debt.initialAmount,
        debt.interestRate / 100,
        initialPayment,
        startDate,
      );
      setOptimizedPlan(optimizedResult);

      CrashReporter.logEvent('PayoffSimulator: Initialized', {
        debtId: debt._id,
        minimumPayment: debt.minimumPayment,
      });
    } catch (err: any) {
      setError(err.message || 'Failed to calculate payoff');
      CrashReporter.reportScreenError('PayoffSimulator', err, {
        reason: 'Initial calculation failed',
      });
    }
  }, [debt]);

  const calculateOptimizedPlan = useCallback(
    (payment: number) => {
      if (!debt) return;
      try {
        setLoading(true);
        const startDate = debt.dueDate ? new Date(debt.dueDate) : new Date();
        const result = calculatePayoffSchedule(
          debt.initialAmount,
          debt.interestRate / 100,
          payment,
          startDate,
        );
        setOptimizedPlan(result);
        setError(null);
      } catch (err: any) {
        setError(err.message || 'Failed to calculate payoff');
        CrashReporter.reportScreenError('PayoffSimulator', err, {
          reason: 'Optimized plan calculation failed',
          payment,
        });
      } finally {
        setLoading(false);
      }
    },
    [debt],
  );

  const handleSliderChange = useCallback(
    (value: number) => {
      setSelectedPayment(value);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        calculateOptimizedPlan(value);
      }, 100);
    },
    [calculateOptimizedPlan],
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <Content
      onBackPress={() => {
        navigation.goBack();
      }}
      headerText="Payoff Simulator">
      <View style={styles.payoffSimulatorContainer}>
        {!debt ? (
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <Text style={{color: Colors.white, fontSize: 16}}>
              Debt information is missing. Please go back and try again.
            </Text>
          </View>
        ) : (
          <>
            <Text style={styles.instructionText}>
              Select your monthly payment amount to adjust your payoff plan.
            </Text>

            <Text style={styles.paymentAmountDisplay}>
              {formatCurrency(selectedPayment || debt.minimumPayment)}
            </Text>

            {debt && (
              <View style={styles.sliderContainer}>
                <Slider
                  step={1}
                  value={selectedPayment}
                  minimumValue={debt.minimumPayment}
                  maximumValue={debt.minimumPayment * 3}
                  onValueChange={handleSliderChange}
                  thumbTintColor={Colors.primaryColor}
                  minimumTrackTintColor={Colors.primaryColor}
                  maximumTrackTintColor={Colors.backgroundColor}
                  style={styles.sliderStyle}
                  disabled={loading}
                />
              </View>
            )}

            {error && (
              <Text
                style={{color: Colors.red, textAlign: 'center', marginTop: 10}}>
                {error}
              </Text>
            )}

            {currentPlan && optimizedPlan && (
              <View style={styles.planCardContainer}>
                <View style={styles.planCard}>
                  <Text style={styles.planCardLabel}>Current Plan</Text>
                  {currentPlan.monthsToPayoff === -1 ? (
                    <Text style={styles.planCardMonth}>Never</Text>
                  ) : currentPlan.payoffDate === 'Never' ? (
                    <Text style={styles.planCardMonth}>Never</Text>
                  ) : (
                    <>
                      <Text style={styles.planCardMonth}>
                        {currentPlan.payoffDate.split(' ')[0] || 'N/A'}
                      </Text>
                      <Text style={styles.planCardYear}>
                        {currentPlan.payoffDate.split(' ')[1] || ''}
                      </Text>
                    </>
                  )}
                </View>

                <View style={styles.planCard}>
                  <Text style={styles.planCardLabel}>Optimized Plan</Text>
                  {optimizedPlan.monthsToPayoff === -1 ? (
                    <Text style={styles.planCardMonth}>Never</Text>
                  ) : optimizedPlan.payoffDate === 'Never' ? (
                    <Text style={styles.planCardMonth}>Never</Text>
                  ) : (
                    <>
                      <Text style={styles.planCardMonth}>
                        {optimizedPlan.payoffDate.split(' ')[0] || 'N/A'}
                      </Text>
                      <Text style={styles.planCardYear}>
                        {optimizedPlan.payoffDate.split(' ')[1] || ''}
                      </Text>
                      {currentPlan.totalInterest > 0 &&
                        optimizedPlan.totalInterest > 0 &&
                        optimizedPlan.monthsToPayoff !== -1 &&
                        currentPlan.monthsToPayoff !== -1 && (
                          <Text style={styles.planCardInterest}>
                            +
                            {formatCurrency(
                              calculateInterestSaved(
                                currentPlan.totalInterest,
                                optimizedPlan.totalInterest,
                              ),
                            )}{' '}
                            in interest saved
                          </Text>
                        )}
                    </>
                  )}
                </View>
              </View>
            )}

            {loading && (
              <Text
                style={{
                  color: Colors.white,
                  textAlign: 'center',
                  marginTop: 10,
                }}>
                Calculating...
              </Text>
            )}
          </>
        )}
      </View>
    </Content>
  );
};

export default PayoffSimulator;
