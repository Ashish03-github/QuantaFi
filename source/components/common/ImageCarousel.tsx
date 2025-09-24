import React from 'react';
import {
  GestureResponderEvent,
  Image,
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Ionicon from 'react-native-vector-icons/Ionicons';
import Materialicon from 'react-native-vector-icons/MaterialIcons';
import Carousel from 'react-native-reanimated-carousel';
import Animated, {
  Extrapolate,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import {SCREEN_HEIGHT, SCREEN_WIDTH} from '../../theme/layout';
import {btnOpacity} from '../../theme/variables';
import LinearGradient from 'react-native-linear-gradient';
import Button from './Button';
const width = SCREEN_WIDTH;
const height = SCREEN_HEIGHT;
const DOT_WIDTH = 10;

interface ImageCarouselProps {
  testID?:string;
  loop?: boolean;
  width?: number;
  height?: number;
  autoPlay?: boolean;
  pagingEnabled?: boolean;
  autoPlayInterval?: number;
  scrollAnimationDuration?: number;
  headerImages: ImageSourcePropType[];
  headerTexts?: {
    heading: string;
    subHeading: string;
    text: string;
    onPress: () => void;
  }[];
  isFavourite?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  imageContainerStyle?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
  onInfoPress?: (event: GestureResponderEvent) => void;
  onFavPress?: (status: boolean) => void;
}

const ImageCarousel: React.FC<ImageCarouselProps> = props => {
  const progressValue = useSharedValue<number>(0);

  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  if (!props.headerImages.length) return null;

  return (
    <View testID='image-caousel' style={[styles.container, props.containerStyle]}>
      <Carousel
        loop={props.loop}
        pagingEnabled={props.pagingEnabled ? props.pagingEnabled : true}
        width={props.width ? props.width : width}
        height={props.height ? props.height : height}
        autoPlay={props.autoPlay}
        autoPlayInterval={
          props.autoPlayInterval ? props.autoPlayInterval : 1500
        }
        data={props.headerImages}
        scrollAnimationDuration={
          props.scrollAnimationDuration ? props.scrollAnimationDuration : 1000
        }
        onProgressChange={(_, absoluteProgress) =>
          (progressValue.value = absoluteProgress)
        }
        // onSnapToItem={index => console.log('current index:', index)}
        renderItem={({index}) => (
          <View style={[styles.innerContainer, props.imageContainerStyle]}>
            <Image
              source={props.headerImages[index]}
              style={[styles.image, props.imageStyle]}
            />
            <LinearGradient
              colors={Colors.postAuthGradient}
              style={[styles.image, StyleSheet.absoluteFill]}></LinearGradient>
            {props.headerTexts && (
              <View style={styles.texts}>
                <Image source={Colors.logo} style={styles.logo} />
                <Text testID={`heading-text-${index}`} style={styles.imageLabelHeading}>
                  {props.headerTexts[index].heading}
                </Text>
                <Text testID='subheading-text' style={styles.imageLabelSubHeading}>
                  {props.headerTexts[index].subHeading}
                </Text>
                <Text testID='description-text' style={[styles.imageLabelText, {marginBottom: 60}]}>
                  {props.headerTexts[index].text}
                </Text>

                <Button
                  testID='carousel-button'
                  icon="arrowright"
                  onPress={props.headerTexts[index].onPress}
                  style={Layout.alignItemSelfCenter}
                />
              </View>
            )}
          </View>
        )}
      />

      <View style={styles.bottom}>
        {props.headerImages.length > 1 && !!progressValue && (
          <View style={styles.paginations}>
            {props.headerImages.map((img, index) => {
              return (
                <PaginationItem
                  key={index}
                  index={index}
                  animValue={progressValue}
                  length={props.headerImages.length}
                />
              );
            })}
          </View>
        )}
      </View>
    </View>
  );
};

const PaginationItem: React.FC<{
  index: number;
  length: number;
  animValue: SharedValue<number>;
  isRotate?: boolean;
}> = props => {
  const {animValue, index, length, isRotate} = props;

  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const animStyle = useAnimatedStyle(() => {
    let inputRange = [index - 1, index, index + 1];
    let outputRange = [-DOT_WIDTH, 0, DOT_WIDTH];

    if (index === 0 && animValue?.value > length - 1) {
      inputRange = [length - 1, length, length + 1];
      outputRange = [-DOT_WIDTH, 0, DOT_WIDTH];
    }

    return {
      transform: [
        {
          translateX: interpolate(
            animValue?.value,
            inputRange,
            outputRange,
            Extrapolate.CLAMP,
          ),
        },
      ],
    };
  }, [animValue, index, length]);
  return (
    <View testID="pagination-dot" style={styles.dotContainer}>
      <Animated.View style={[styles.dot, animStyle]} />
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      ...Layout.alignItemsCenter,
    },
    innerContainer: {
      ...Layout.fill,
      backgroundColor: Colors.backgroundColor,
    },
    image: {
      width: SCREEN_WIDTH,
      height: 300,
    },
    texts: {
      marginTop: -30,
      paddingHorizontal: 25,
    },
    logo: {
      ...Layout.alignItemSelfCenter,
      height: 40,
      width: 40 * 0.833,
      marginBottom: 10,
    },
    imageLabelHeading: {
      ...Layout.alignItemSelfCenter,
      ...Fonts.font600,
      ...Fonts.bigFontSize,
      ...Fonts.textCenter,
      color: Colors.white,
      marginTop: 2,
    },
    imageLabelSubHeading: {
      ...Layout.alignItemSelfCenter,
      ...Fonts.font400,
      ...Fonts.sz40,
      ...Fonts.textCenter,
      color: Colors.primaryColor,
    },
    imageLabelText: {
      ...Layout.alignItemSelfCenter,
      ...Fonts.font500,
      ...Fonts.sz13,
      ...Fonts.textCenter,
      color: Colors.lightGrey,
      marginTop: 2,
    },
    bottom: {
      // ...Layout.selfEnd,
      ...Layout.rowHCenter,
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsEnd,
      width: width,
      height: height - 50,
      // backgroundColor: 'red',
    },
    buttons: {
      ...Layout.rowHCenter,
      position: 'absolute',
      right: 0,
      top: 0,
    },
    paginations: {
      ...Layout.rowVCenter,
      marginTop: 6,
      // ...Layout.alignItemSelfCenter,
      // width: width,
    },
    dotContainer: {
      backgroundColor: Colors.lightGrey,
      width: DOT_WIDTH,
      height: DOT_WIDTH,
      borderRadius: 50,
      overflow: 'hidden',
      marginHorizontal: 2,
      // transform: [
      //   {
      //     rotateZ: isRotate ? '90deg' : '0deg',
      //   },
      // ],
    },
    dot: {
      borderRadius: 50,
      backgroundColor: Colors.primaryColor,
      flex: 1,
    },
  });

export default ImageCarousel;
