/**
 * ImportProgressBottomSheet Component
 * Shows historical import progress with animated progress bar
 * Displays transaction count, batch progress, and ETA
 */

import React, {useEffect} from 'react';
import {View, Text, StyleSheet, ActivityIndicator, Animated} from 'react-native';
import BottomSheet from '../../../components/common/BottomSheet';
import {Button} from '../../../components/common';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {ImportProgressBottomSheetProps} from '../types';

const ImportProgressBottomSheet: React.FC<ImportProgressBottomSheetProps> = ({
  visible,
  progress,
  onCancel,
  onComplete,
  onClose,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const progressAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progress.percentage,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [progress.percentage, progressAnim]);

  const formatTime = (seconds?: number): string => {
    if (!seconds) return '--:--';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusIcon = () => {
    switch (progress.status) {
      case 'completed':
        return <Icon name="check-circle" size={48} color={Colors.green} />;
      case 'error':
        return <Icon name="alert-circle" size={48} color={Colors.lightRed} />;
      case 'cancelled':
        return <Icon name="cancel" size={48} color={Colors.orange} />;
      default:
        return <ActivityIndicator size="large" color={Colors.primaryColor} />;
    }
  };

  const getStatusMessage = () => {
    switch (progress.status) {
      case 'completed':
        return 'Import Complete!';
      case 'error':
        return 'Import Failed';
      case 'cancelled':
        return 'Import Cancelled';
      default:
        return 'Importing Transactions...';
    }
  };

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <BottomSheet
      open={visible}
      title="Historical Import"
      height={480}
      onClose={onClose}>
      <View style={styles.container}>
        {/* Status Icon */}
        <View style={styles.statusIconContainer}>{getStatusIcon()}</View>

        {/* Status Message */}
        <Text style={styles.statusMessage}>{getStatusMessage()}</Text>

        {/* Progress Bar */}
        {progress.status === 'importing' && (
          <View style={styles.progressSection}>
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
            <Text style={styles.progressPercentage}>
              {Math.round(progress.percentage)}%
            </Text>
          </View>
        )}

        {/* Statistics */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Icon
              name="database-import"
              size={20}
              color={Colors.primaryColor}
            />
            <View style={styles.statTextContainer}>
              <Text style={styles.statLabel}>Transactions</Text>
              <Text style={styles.statValue}>
                {progress.transactionsImported.toLocaleString()} /{' '}
                {progress.transactionsTotal.toLocaleString()}
              </Text>
            </View>
          </View>

          {progress.status === 'importing' && (
            <>
              <View style={styles.statItem}>
                <Icon name="package-variant" size={20} color={Colors.green} />
                <View style={styles.statTextContainer}>
                  <Text style={styles.statLabel}>Batch Progress</Text>
                  <Text style={styles.statValue}>
                    {progress.currentBatch} / {progress.totalBatches}
                  </Text>
                </View>
              </View>

              <View style={styles.statItem}>
                <Icon name="clock-outline" size={20} color={Colors.orange} />
                <View style={styles.statTextContainer}>
                  <Text style={styles.statLabel}>Est. Time Remaining</Text>
                  <Text style={styles.statValue}>
                    {formatTime(progress.estimatedTimeRemaining)}
                  </Text>
                </View>
              </View>
            </>
          )}

          {progress.duplicatesFound > 0 && (
            <View style={styles.statItem}>
              <Icon name="file-document-multiple" size={20} color={Colors.lightRed} />
              <View style={styles.statTextContainer}>
                <Text style={styles.statLabel}>Duplicates Found</Text>
                <Text style={styles.statValue}>{progress.duplicatesFound}</Text>
              </View>
            </View>
          )}

          {progress.errorCount > 0 && (
            <View style={styles.statItem}>
              <Icon name="alert" size={20} color={Colors.lightRed} />
              <View style={styles.statTextContainer}>
                <Text style={styles.statLabel}>Errors</Text>
                <Text style={styles.statValue}>{progress.errorCount}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Current Date Being Processed */}
        {progress.status === 'importing' && progress.currentDate && (
          <View style={styles.currentDateContainer}>
            <Icon name="calendar-today" size={16} color={Colors.textGrey} />
            <Text style={styles.currentDateText}>
              Processing: {new Date(progress.currentDate).toLocaleDateString()}
            </Text>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.buttonsContainer}>
          {progress.status === 'importing' && onCancel && (
            <Button
              label="Cancel Import"
              withGradient={false}
              onPress={onCancel}
              style={styles.cancelButton}
              textStyle={styles.cancelButtonText}
            />
          )}

          {progress.status === 'completed' && onComplete && (
            <Button
              label="View Transactions"
              withGradient={true}
              onPress={onComplete}
              style={styles.completeButton}
            />
          )}

          {(progress.status === 'error' || progress.status === 'cancelled') && (
            <Button
              label="Close"
              withGradient={false}
              onPress={onClose}
              style={styles.closeButton}
            />
          )}
        </View>
      </View>
    </BottomSheet>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: scale(20),
      paddingBottom: verticalScale(20),
    },
    statusIconContainer: {
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      marginTop: verticalScale(20),
      marginBottom: verticalScale(16),
    },
    statusMessage: {
      ...Fonts.sz20,
      ...Fonts.font600,
      color: Colors.white,
      textAlign: 'center',
      marginBottom: verticalScale(20),
    },
    progressSection: {
      marginBottom: verticalScale(24),
    },
    progressBarContainer: {
      height: scale(8),
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(4),
      overflow: 'hidden',
      marginBottom: verticalScale(8),
    },
    progressBarFill: {
      height: '100%',
      borderRadius: scale(4),
    },
    progressPercentage: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.primaryColor,
      textAlign: 'right',
    },
    statsContainer: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(12),
      padding: scale(16),
      marginBottom: verticalScale(16),
    },
    statItem: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      marginBottom: verticalScale(12),
    },
    statTextContainer: {
      marginLeft: scale(12),
      flex: 1,
    },
    statLabel: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.textGrey,
    },
    statValue: {
      ...Fonts.sz16,
      ...Fonts.font600,
      color: Colors.white,
      marginTop: verticalScale(2),
    },
    currentDateContainer: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      backgroundColor: Colors.backgroundColor,
      paddingVertical: verticalScale(8),
      paddingHorizontal: scale(16),
      borderRadius: scale(20),
      marginBottom: verticalScale(16),
    },
    currentDateText: {
      ...Fonts.sz13,
      ...Fonts.font500,
      color: Colors.textGrey,
      marginLeft: scale(6),
    },
    buttonsContainer: {
      marginTop: verticalScale(8),
    },
    cancelButton: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(100),
    },
    cancelButtonText: {
      ...Fonts.sz16,
      ...Fonts.font600,
      color: Colors.lightRed,
    },
    completeButton: {
      borderRadius: scale(100),
    },
    closeButton: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(100),
    },
  });

export default ImportProgressBottomSheet;

