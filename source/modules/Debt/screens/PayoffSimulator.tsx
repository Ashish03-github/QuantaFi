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
import CrashReporter from '../../../utils/crashlytics/CrashReporter';

const PayoffSimulator = () => {
  const route = useRoute();
  const navigation = useNavigation<DrawerNavigation>();
  const {Colors} = useTheme();
  const {styles} = useDebtStyle();
  const debt = (route.params as any)?.debt as Debt | undefined;

  const [selectedPayment, setSelectedPayment] = useState(0);
  const [loading, setLoading] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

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

            <Text style={styles.paymentAmountDisplay}>$ 40</Text>

            {debt && (
              <View style={styles.sliderContainer}>
                <Slider
                  step={1}
                  disabled={loading}
                  value={selectedPayment}
                  style={styles.sliderStyle}
                  minimumValue={debt.minimumPayment}
                  onValueChange={() => console.log('sliding')}
                  thumbTintColor={Colors.primaryColor}
                  maximumValue={debt.minimumPayment * 3}
                  minimumTrackTintColor={Colors.primaryColor}
                  maximumTrackTintColor={Colors.black}
                />
              </View>
            )}

            <View style={styles.planCardContainer}>
              <View style={styles.planCard}>
                <Text style={styles.planCardLabel}>Current Plan</Text>
                <Text style={styles.planCardMonth}>April</Text>
                <Text style={styles.planCardYear}>2036</Text>
              </View>

              <View style={styles.planCard}>
                <Text style={styles.planCardLabel}>Optimized Plan</Text>
                <Text style={styles.planCardMonth}>December</Text>
                <Text style={styles.planCardYear}>2026</Text>

                <Text style={styles.planCardInterest}>
                  + $1356 in interest saved
                </Text>
              </View>
            </View>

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
