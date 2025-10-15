import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

interface ErrorSuggestionsProps {
  suggestions: string[];
}

const ErrorSuggestions: React.FC<ErrorSuggestionsProps> = ({suggestions}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  if (!suggestions || suggestions.length === 0) return null;

  return (
    <View style={styles.errorSuggestionsContainer}>
      <View style={styles.suggestionsTitleContainer}>
        <View style={styles.suggestionNumber}>
          <Icon name="lightbulb-on" size={12} color={Colors.backgroundColor} />
        </View>
        <Text style={styles.errorSuggestionsTitle}>Troubleshooting Tips</Text>
      </View>
      {suggestions.map((suggestion, index) => (
        <View key={index} style={styles.errorSuggestionItem}>
          <Icon name="check-circle" size={16} color={Colors.primaryColor} />
          <Text style={styles.errorSuggestionText}>{suggestion}</Text>
        </View>
      ))}
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    errorSuggestionsContainer: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(16),
      padding: scale(16),
      marginTop: verticalScale(16),
    },
    suggestionsTitleContainer: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      marginBottom: verticalScale(12),
    },
    suggestionNumber: {
      width: scale(24),
      height: scale(24),
      borderRadius: scale(12),
      backgroundColor: Colors.primaryColor,
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      marginRight: scale(10),
    },
    errorSuggestionsTitle: {
      ...Fonts.sz16,
      ...Fonts.font600,
      color: Colors.white,
    },
    errorSuggestionItem: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      marginBottom: scale(8),
    },
    errorSuggestionText: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginLeft: scale(8),
      flex: 1,
      lineHeight: scale(20),
    },
  });

export default ErrorSuggestions;

