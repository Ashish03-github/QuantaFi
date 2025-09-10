import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  Platform,
  AppState,
  ActivityIndicator,
} from 'react-native';
import React, {useRef, useState, useCallback, useEffect} from 'react';
import {
  TestIds,
  BannerAd,
  BannerAdSize,
  useForeground,
} from 'react-native-google-mobile-ads';
import {scale} from '../../theme/scale';
import NativeAdView from 'react-native-admob-native-ads';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';

// Type definitions for better type safety
export type BannerAdSizeType =
  | 'BANNER'
  | 'LARGE_BANNER'
  | 'MEDIUM_RECTANGLE'
  | 'FULL_BANNER'
  | 'LEADERBOARD'
  | 'SMART_BANNER'
  | 'ADAPTIVE_BANNER'
  | 'ANCHORED_ADAPTIVE_BANNER';

export type CollapsibleType = 'top' | 'bottom' | 'none';

export interface BannerAdComponentProps {
  // Ad configuration
  adUnitId?: string;
  size?: BannerAdSizeType;
  sizes?: BannerAdSizeType[]; // For GAM banner ads
  isGAM?: boolean; // Google Ad Manager banner

  // Styling
  containerStyle?: ViewStyle;
  marginVertical?: number;
  marginHorizontal?: number;
  height?: number;

  // Request options
  requestNonPersonalizedAdsOnly?: boolean;
  keywords?: string[];
  contentUrl?: string;
  location?: {
    latitude: number;
    longitude: number;
    accuracy: number;
  };
  collapsible?: CollapsibleType;

  // Event handlers
  onAdLoaded?: () => void;
  onAdFailedToLoad?: (error: any) => void;
  onAdOpened?: () => void;
  onAdClosed?: () => void;
  onAdImpression?: () => void;
  onAdClicked?: () => void;
  onPaid?: (paidEvent: any) => void;

  // Error handling
  showErrorFallback?: boolean;
  errorFallbackText?: string;
  errorFallbackStyle?: ViewStyle;

  // Loading state
  showLoadingState?: boolean;
  loadingText?: string;
  loadingStyle?: ViewStyle;

  // Auto-reload on foreground (iOS specific)
  autoReloadOnForeground?: boolean;

  // Debug mode
  debug?: boolean;
}

const BannerAdComponent: React.FC<BannerAdComponentProps> = ({
  // Ad configuration
  adUnitId = __DEV__ ? TestIds.BANNER : TestIds.BANNER,
  size = 'BANNER',
  sizes,
  isGAM = false,

  // Styling
  containerStyle,
  marginVertical = scale(10),
  marginHorizontal = 0,
  height,

  // Request options
  requestNonPersonalizedAdsOnly = true,
  keywords = [],
  contentUrl,
  location,
  collapsible = 'none',

  // Event handlers
  onAdLoaded,
  onAdFailedToLoad,
  onAdOpened,
  onAdClosed,
  onAdImpression,
  onAdClicked,
  onPaid,

  // Error handling
  showErrorFallback = false,
  errorFallbackText = 'Ad failed to load',
  errorFallbackStyle,

  // Loading state
  showLoadingState = false,
  loadingText = 'Loading ad...',
  loadingStyle,

  // Auto-reload on foreground
  autoReloadOnForeground = true,

  // Debug mode
  debug = __DEV__,
}) => {
  const bannerRef = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const {Colors, Fonts, Layout} = useTheme();

  const requestOptions = {
    requestNonPersonalizedAdsOnly,
    keywords,
    contentUrl,
    location,
    ...(collapsible !== 'none' && {
      networkExtras: {
        collapsible,
      },
    }),
  };

  const handleAdLoaded = useCallback(() => {
    setIsLoading(false);
    setHasError(false);
    setIsLoaded(true);
    if (debug) console.log('BannerAd: Ad loaded successfully');
    onAdLoaded?.();
  }, [onAdLoaded, debug]);

  const handleAdFailedToLoad = useCallback(
    (error: any) => {
      setIsLoading(false);
      setHasError(true);
      setIsLoaded(false);
      if (debug) console.error('BannerAd: Failed to load:', error);
      onAdFailedToLoad?.(error);
    },
    [onAdFailedToLoad, debug],
  );

  const handleAdOpened = useCallback(() => {
    if (debug) console.log('BannerAd: Ad opened');
    onAdOpened?.();
  }, [onAdOpened, debug]);

  const handleAdClosed = useCallback(() => {
    if (debug) console.log('BannerAd: Ad closed');
    onAdClosed?.();
  }, [onAdClosed, debug]);

  const handleAdImpression = useCallback(() => {
    if (debug) console.log('BannerAd: Ad impression');
    onAdImpression?.();
  }, [onAdImpression, debug]);

  const handleAdClicked = useCallback(() => {
    if (debug) console.log('BannerAd: Ad clicked');
    onAdClicked?.();
  }, [onAdClicked, debug]);

  const handlePaid = useCallback(
    (paidEvent: any) => {
      if (debug) console.log('BannerAd: Paid event:', paidEvent);
      onPaid?.(paidEvent);
    },
    [onPaid, debug],
  );

  useForeground(() => {
    if (autoReloadOnForeground && Platform.OS === 'ios' && bannerRef.current) {
      if (debug) console.log('BannerAd: Reloading on foreground (iOS)');
      setIsLoading(true); // Set loading when reloading
      bannerRef.current.load();
    }
  });

  // Loading indicator component
  const LoadingIndicator = () => (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="small" color={Colors.white} />
      <Text style={styles.loadingText}>{loadingText}</Text>
    </View>
  );

  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.container}>
      <BannerAd
        ref={bannerRef}
        unitId={adUnitId}
        size={BannerAdSize.FULL_BANNER}
        // size={getBannerAdSize(size)}
        requestOptions={requestOptions}
        onAdLoaded={handleAdLoaded}
        onAdFailedToLoad={handleAdFailedToLoad}
        onAdOpened={handleAdOpened}
        onAdClosed={handleAdClosed}
        onAdImpression={handleAdImpression}
        onAdClicked={handleAdClicked}
        onPaid={handlePaid}
      />
      {isLoading && !hasError && <LoadingIndicator />}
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
      width: '100%',
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      marginVertical: scale(10),
      backgroundColor: 'transparent',
      minHeight: scale(60),
      position: 'relative',
    },
    loadingContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      ...Layout.row,
      ...Layout.alignItemsCenter,
      backgroundColor: 'transparent',
      ...Layout.justifyContentCenter,
    },
    loadingText: {
      ...Fonts.font400,
      ...Fonts.sz12,
      color: Colors.grey,
      marginLeft: scale(8),
    },
  });

export default BannerAdComponent;
