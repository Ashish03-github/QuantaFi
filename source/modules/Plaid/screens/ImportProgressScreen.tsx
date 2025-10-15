/**
 * ImportProgressScreen
 * Full-screen historical import status display
 * Shows detailed progress with transaction count, batch info, and ETA
 */

import React, {useEffect, useState} from 'react';
import {View, Text, ScrollView, StyleSheet, Animated} from 'react-native';
import {Content, Button} from '../../../components/common';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {useRoute, RouteProp, useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import {ImportProgress} from '../types';

type ImportProgressScreenRouteParams = {
  itemId: string;
  institutionName: string;
};

const ImportProgressScreen: React.FC = () => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const route = useRoute<RouteProp<{params: ImportProgressScreenRouteParams}, 'params'>>();
  const navigation = useNavigation<DrawerNavigation>();

  const {itemId, institutionName} = route.params || {};

  // Simulated progress for UI demonstration
  const [progress, setProgress] = useState<ImportProgress>({
    status: 'importing',
    percentage: 0,
    currentBatch: 0,
    totalBatches: 10,
    transactionsImported: 0,
    transactionsTotal: 1000,
    startTime: new Date().toISOString(),
    errorCount: 0,
    duplicatesFound: 0,
  });

  const progressAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progress.percentage,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [progress.percentage, progressAnim]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  const formatTime = (seconds?: number): string => {
    if (!seconds) return '--:--';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCancel = () => {
    // UI only - implement cancel logic
    navigation.goBack();
  };

  const handleComplete = () => {
    navigation.navigate('BankAccounts');
  };

  return (
    <Content headerText="Importing Transactions" noBottom={true}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}>
        
        {/* Institution Info */}
        <View style={styles.headerSection}>
          <Icon name="bank" size={48} color={Colors.primaryColor} />
          <Text style={styles.institutionText}>{institutionName}</Text>
          <Text style={styles.statusText}>
            {progress.status === 'completed'
              ? 'Import Complete!'
              : 'Importing historical transactions...'}
          </Text>
        </View>

        {/* Large Progress Circle */}
        <View style={styles.progressCircleContainer}>
          <View
            style={[
              styles.progressCircle,
              {borderColor: Colors.primaryColor},
            ]}>
            <Text style={styles.progressPercentageText}>
              {Math.round(progress.percentage)}%
            </Text>
            <Text style={styles.progressLabelText}>Complete</Text>
          </View>
        </View>

        {/* Linear Progress Bar */}
        <View style={styles.progressBarSection}>
          <View style={styles.progressBarContainer}>
            <Animated.View
              style={[
                styles.progressBarFill,
                {
                  width: progressWidth,
                  backgroundColor: Colors.primaryColor,
                },
              ]}
            />
          </View>
        </View>

        {/* Statistics Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Icon name="database-import" size={32} color={Colors.primaryColor} />
            <Text style={styles.statValue}>
              {progress.transactionsImported.toLocaleString()}
            </Text>
            <Text style={styles.statLabel}>Imported</Text>
          </View>

          <View style={styles.statCard}>
            <Icon name="database" size={32} color={Colors.green} />
            <Text style={styles.statValue}>
              {progress.transactionsTotal.toLocaleString()}
            </Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Icon name="package-variant" size={32} color={Colors.orange} />
            <Text style={styles.statValue}>
              {progress.currentBatch} / {progress.totalBatches}
            </Text>
            <Text style={styles.statLabel}>Batches</Text>
          </View>

          <View style={styles.statCard}>
            <Icon name="clock-outline" size={32} color={Colors.textGrey} />
            <Text style={styles.statValue}>
              {formatTime(progress.estimatedTimeRemaining)}
            </Text>
            <Text style={styles.statLabel}>Remaining</Text>
          </View>
        </View>

        {/* Additional Info */}
        {progress.duplicatesFound > 0 && (
          <View style={styles.infoCard}>
            <Icon name="alert-circle" size={20} color={Colors.orange} />
            <Text style={styles.infoText}>
              {progress.duplicatesFound} duplicate transaction{progress.duplicatesFound > 1 ? 's' : ''} found and skipped
            </Text>
          </View>
        )}

        {progress.errorCount > 0 && (
          <View style={[styles.infoCard, {backgroundColor: 'rgba(255, 170, 155, 0.1)'}]}>
            <Icon name="alert" size={20} color={Colors.lightRed} />
            <Text style={[styles.infoText, {color: Colors.lightRed}]}>
              {progress.errorCount} error{progress.errorCount > 1 ? 's' : ''} encountered
            </Text>
          </View>
        )}

        {/* Current Date Processing */}
        {progress.currentDate && progress.status === 'importing' && (
          <View style={styles.currentDateCard}>
            <Icon name="calendar-today" size={18} color={Colors.primaryColor} />
            <Text style={styles.currentDateText}>
              Processing transactions from{' '}
              {new Date(progress.currentDate).toLocaleDateString()}
            </Text>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.buttonsContainer}>
          {progress.status === 'importing' && (
            <Button
              label="Cancel Import"
              withGradient={false}
              onPress={handleCancel}
              style={styles.cancelButton}
              textStyle={styles.cancelButtonText}
            />
          )}

          {progress.status === 'completed' && (
            <Button
              label="View Accounts"
              withGradient={true}
              onPress={handleComplete}
              style={styles.completeButton}
            />
          )}
        </View>
      </ScrollView>
    </Content>
  );
};

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    contentContainer: {
      paddingHorizontal: scale(20),
      paddingBottom: verticalScale(40),
    },
    headerSection: {
      ...Layout.alignItemsCenter,
      marginTop: verticalScale(30),
      marginBottom: verticalScale(30),
    },
    institutionText: {
      ...Fonts.sz22,
      ...Fonts.font600,
      color: Colors.white,
      marginTop: verticalScale(12),
    },
    statusText: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginTop: verticalScale(8),
      textAlign: 'center',
    },
    progressCircleContainer: {
      ...Layout.alignItemsCenter,
      marginVertical: verticalScale(30),
    },
    progressCircle: {
      width: scale(160),
      height: scale(160),
      borderRadius: scale(80),
      borderWidth: scale(12),
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
    },
    progressPercentageText: {
      ...Fonts.sz40,
      ...Fonts.font700,
      color: Colors.white,
    },
    progressLabelText: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginTop: verticalScale(4),
    },
    progressBarSection: {
      marginBottom: verticalScale(30),
    },
    progressBarContainer: {
      height: scale(12),
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(6),
      overflow: 'hidden',
    },
    progressBarFill: {
      height: '100%',
      borderRadius: scale(6),
    },
    statsGrid: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
      marginBottom: verticalScale(16),
      gap: scale(12),
    },
    statCard: {
      flex: 1,
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(16),
      padding: scale(16),
      ...Layout.alignItemsCenter,
    },
    statValue: {
      ...Fonts.sz20,
      ...Fonts.font700,
      color: Colors.white,
      marginTop: verticalScale(8),
    },
    statLabel: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginTop: verticalScale(4),
    },
    infoCard: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      backgroundColor: 'rgba(255, 123, 1, 0.1)',
      padding: scale(14),
      borderRadius: scale(12),
      marginBottom: verticalScale(12),
    },
    infoText: {
      ...Fonts.sz13,
      ...Fonts.font500,
      color: Colors.orange,
      marginLeft: scale(10),
      flex: 1,
    },
    currentDateCard: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      backgroundColor: Colors.backgroundColor2,
      padding: scale(12),
      borderRadius: scale(20),
      marginTop: verticalScale(12),
    },
    currentDateText: {
      ...Fonts.sz13,
      ...Fonts.font500,
      color: Colors.primaryColor,
      marginLeft: scale(8),
    },
    buttonsContainer: {
      marginTop: verticalScale(30),
    },
    cancelButton: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(100),
    },
    cancelButtonText: {
      color: Colors.lightRed,
    },
    completeButton: {
      borderRadius: scale(100),
    },
  });

export default ImportProgressScreen;

