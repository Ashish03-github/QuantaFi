import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';
import {DuplicateMatch} from '../../utils/duplicateDetection';
import {getSimilarityColor, formatCurrency, formatDate} from './duplicateHelpers';

interface DuplicateCardProps {
  duplicate: DuplicateMatch;
  onPress: (duplicate: DuplicateMatch) => void;
}

const DuplicateCard: React.FC<DuplicateCardProps> = ({duplicate, onPress}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const similarityColor = getSimilarityColor(duplicate.similarityScore, Colors);

  return (
    <TouchableOpacity
      style={styles.duplicateCard}
      onPress={() => onPress(duplicate)}
      activeOpacity={0.7}>
      {/* Similarity Badge */}
      <View style={[styles.similarityBadge, {borderColor: similarityColor}]}>
        <Text style={[styles.similarityText, {color: similarityColor}]}>
          {Math.round(duplicate.similarityScore)}%
        </Text>
      </View>

      {/* Transaction Comparison */}
      <View style={styles.comparisonRow}>
        <View style={styles.transactionColumn}>
          <Text style={styles.merchantName} numberOfLines={1}>
            {duplicate.transaction1.name}
          </Text>
          <Text style={styles.dateText}>{formatDate(duplicate.transaction1.date)}</Text>
          <Text
            style={[
              styles.amountText,
              {color: duplicate.transaction1.amount < 0 ? Colors.green : Colors.lightRed},
            ]}>
            {formatCurrency(duplicate.transaction1.amount)}
          </Text>
        </View>

        <Icon name="approximately-equal" size={24} color={Colors.textGrey} />

        <View style={styles.transactionColumn}>
          <Text style={styles.merchantName} numberOfLines={1}>
            {duplicate.transaction2.name}
          </Text>
          <Text style={styles.dateText}>{formatDate(duplicate.transaction2.date)}</Text>
          <Text
            style={[
              styles.amountText,
              {color: duplicate.transaction2.amount < 0 ? Colors.green : Colors.lightRed},
            ]}>
            {formatCurrency(duplicate.transaction2.amount)}
          </Text>
        </View>
      </View>

      {/* Match Type Badge */}
      <View
        style={[
          styles.matchTypeBadge,
          {backgroundColor: similarityColor + '20'},
        ]}>
        <Text style={[styles.matchTypeText, {color: similarityColor}]}>
          {duplicate.matchType.toUpperCase()} MATCH
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    duplicateCard: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(16),
      padding: scale(16),
      marginHorizontal: scale(16),
      marginBottom: verticalScale(12),
      borderWidth: scale(1),
      borderColor: 'rgba(136, 225, 250, 0.2)',
    },
    similarityBadge: {
      position: 'absolute',
      top: scale(12),
      right: scale(12),
      borderWidth: scale(2),
      borderRadius: scale(20),
      paddingHorizontal: scale(10),
      paddingVertical: verticalScale(4),
      backgroundColor: Colors.backgroundColor,
    },
    similarityText: {
      ...Fonts.sz12,
      ...Fonts.font700,
    },
    comparisonRow: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
      marginTop: verticalScale(8),
      marginBottom: verticalScale(12),
    },
    transactionColumn: {
      flex: 1,
    },
    merchantName: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.white,
      marginBottom: verticalScale(4),
    },
    dateText: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginBottom: verticalScale(4),
    },
    amountText: {
      ...Fonts.sz15,
      ...Fonts.font700,
    },
    matchTypeBadge: {
      alignSelf: 'flex-start',
      paddingHorizontal: scale(10),
      paddingVertical: verticalScale(4),
      borderRadius: scale(8),
    },
    matchTypeText: {
      ...Fonts.sz10,
      ...Fonts.font600,
    },
  });

export default DuplicateCard;

