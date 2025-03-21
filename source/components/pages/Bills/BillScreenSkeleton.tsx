import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {useTheme} from '../../../hooks';
import {SCREEN_HEIGHT, SCREEN_WIDTH} from '../../../theme/layout';
import {scale} from '../../../theme/scale';

interface BillScreenSkeletonProps {
  card?: number;
  cardWidth?:number
  cardHeight?:number,
  style?:StyleProp<ViewStyle>
}

const BillScreenSkeleton: React.FC<BillScreenSkeletonProps> = ({
  card = 3,
  cardWidth = SCREEN_WIDTH - 40,
  cardHeight =  SCREEN_HEIGHT / 6.5,
  style
}) => {
  const {Colors} = useTheme();
  return (
    <>
      {new Array(card).fill(0).map((_, i) => (
        <View
          key={i}
          style={[styles.cardContainerStyle,style]}>
          <SkeletonPlaceholder
            borderRadius={4}
            backgroundColor={Colors.skeletonBackground}
            highlightColor={Colors.skeletonHighlight}>
            <View
              style={{
                height: cardHeight,
                width: cardWidth
              }}></View>
          </SkeletonPlaceholder>
        </View>
      ))}
    </>
  );
};

const styles = StyleSheet.create({
  cardContainerStyle:{marginTop: scale(14), borderRadius: 30, overflow: 'hidden'}
})

export default BillScreenSkeleton;
