import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {SCREEN_WIDTH, SCREEN_HEIGHT} from '../../theme/layout';
import {useTheme} from '../../hooks';
import {scale} from '../../theme/scale';
import {Colors} from '../../theme';

interface BillScreenSkeletonProps {
  testID?: string;
  card?: number;
  cardWidth?: number;
  cardHeight?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
  renderItem?: (index: number) => React.ReactElement;
}

const BillScreenSkeleton: React.FC<BillScreenSkeletonProps> = ({
  testID,
  card = 3,
  cardWidth = SCREEN_WIDTH - 40,
  cardHeight = SCREEN_HEIGHT / 6.5,
  borderRadius = 30,
  style,
  renderItem,
}) => {
  const {Colors} = useTheme();
  return (
    <>
      {new Array(card).fill(0).map((_, i) => (
        <View
          testID={`${testID}-${i}`}
          key={i}
          style={[
            styles.cardContainerStyle,
            style,
            {borderRadius: scale(borderRadius)},
          ]}>
          <SkeletonPlaceholder
            borderRadius={4}
            backgroundColor={Colors.skeletonBackground}
            highlightColor={Colors.skeletonHighlight}>
            {renderItem ? (
              renderItem(i)
            ) : (
              <View
                style={{
                  height: scale(cardHeight),
                  width: scale(cardWidth),
                }}
              />
            )}
          </SkeletonPlaceholder>
        </View>
      ))}
    </>
  );
};

const styles = StyleSheet.create({
  cardContainerStyle: {
    borderRadius: 30,
    overflow: 'hidden',
  },
});

export default BillScreenSkeleton;
