import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import useDashboardStyle from '../../styles/useDashboardStyle';

interface IWelcomeTrendButton {
  onNavigateToReporting: () => void;
}

const WelcomeTrendButton: React.FC<IWelcomeTrendButton> = ({
  onNavigateToReporting,
}) => {
  const {styles} = useDashboardStyle();

  return (
    <View style={styles.trendIndicatiorContainer}>
      <TouchableOpacity
        testID="trends-reporting-btn"
        onPress={onNavigateToReporting}
        style={styles.trendIndicatior}>
        <Text
          numberOfLines={1}
          allowFontScaling={false}
          style={styles.trendIndicatorText}>
          All trends and reports
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default WelcomeTrendButton;
