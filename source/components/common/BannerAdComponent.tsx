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
  const [isLoading, setIsLoading] = useState(true); // Start with loading true
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Map size string to BannerAdSize
  const getBannerAdSize = useCallback((sizeType: BannerAdSizeType) => {
    const sizeMap = {
      BANNER: BannerAdSize.BANNER,
      LARGE_BANNER: BannerAdSize.LARGE_BANNER,
      MEDIUM_RECTANGLE: BannerAdSize.MEDIUM_RECTANGLE,
      FULL_BANNER: BannerAdSize.FULL_BANNER,
      LEADERBOARD: BannerAdSize.LEADERBOARD,
      SMART_BANNER: BannerAdSize.ADAPTIVE_BANNER,
      ADAPTIVE_BANNER: BannerAdSize.ADAPTIVE_BANNER,
      ANCHORED_ADAPTIVE_BANNER: BannerAdSize.ADAPTIVE_BANNER,
    };
    return sizeMap[sizeType] || BannerAdSize.ADAPTIVE_BANNER;
  }, []);

  const getBannerAdSizes = useCallback(
    (sizeTypes: BannerAdSizeType[]) => {
      return sizeTypes.map(getBannerAdSize);
    },
    [getBannerAdSize],
  );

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
      <ActivityIndicator size="small" color="#007AFF" />
      <Text style={styles.loadingText}>{loadingText}</Text>
    </View>
  );

  // Container styles
  // const containerStyles = [
  //   styles.container,
  //   {
  //     marginVertical,
  //     marginHorizontal,
  //     ...(height && {height}),
  //   },
  //   containerStyle,
  // ];

  // if (showLoadingState && isLoading) {
  //   return (
  //     <View style={[containerStyles, styles.loadingContainer, loadingStyle]}>
  //       <Text style={styles.loadingText}>{loadingText}</Text>
  //     </View>
  //   );
  // }

  // if (hasError && showErrorFallback) {
  //   return (
  //     <View
  //       style={[containerStyles, styles.errorContainer, errorFallbackStyle]}>
  //       <Text style={styles.errorText}>{errorFallbackText}</Text>
  //     </View>
  //   );
  // }

  // Always show the ad container, even if there's an error (for debugging)
  // if (hasError && !showErrorFallback) {
  //   return null;
  // }

  // if (isGAM && sizes) {
  //   const {GAMBannerAd} = require('react-native-google-mobile-ads');
  //   return (
  //     <View
  //       style={{
  //         // height: scale(80),
  //         backgroundColor: debug ? '#f0f0f0' : 'transparent',
  //         borderWidth: debug ? 1 : 0,
  //         borderColor: debug ? '#ccc' : 'transparent',
  //         marginVertical: marginVertical,
  //         marginHorizontal: marginHorizontal,
  //         alignItems: 'center',
  //         justifyContent: 'center',
  //         width: '50%',
  //         alignSelf: 'center',
  //         minHeight: scale(80),
  //         position: 'relative',
  //         ...containerStyle,
  //       }}>
  //       {/* {debug && (
  //         <Text
  //           style={{
  //             fontSize: 10,
  //             color: '#666',
  //             position: 'absolute',
  //             top: 2,
  //             left: 2,
  //           }}>
  //           GAM Ad Container{' '}
  //           {hasError
  //             ? '(Error)'
  //             : isLoading
  //             ? '(Loading)'
  //             : isLoaded
  //             ? '(Loaded)'
  //             : '(Waiting)'}
  //         </Text>
  //       )} */}
  //       <GAMBannerAd
  //         ref={bannerRef}
  //         unitId={adUnitId}
  //         sizes={getBannerAdSizes(sizes)}
  //         requestOptions={requestOptions}
  //         onAdLoaded={handleAdLoaded}
  //         onAdFailedToLoad={handleAdFailedToLoad}
  //         onAdOpened={handleAdOpened}
  //         onAdClosed={handleAdClosed}
  //         onAdImpression={handleAdImpression}
  //         onAdClicked={handleAdClicked}
  //         onPaid={handlePaid}
  //       />
  //       {isLoading && !hasError && <LoadingIndicator />}
  //     </View>
  //   );
  // }

  return (
    <View
      style={{
        width: '100%',
        marginVertical: marginVertical,
        marginHorizontal: marginHorizontal,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: scale(60),
        position: 'relative',
        ...containerStyle,
      }}>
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

const styles = StyleSheet.create({
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(248, 249, 250, 0.95)',
    borderRadius: scale(8),
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  loadingText: {
    marginLeft: scale(8),
    fontSize: scale(12),
    color: '#6c757d',
    fontWeight: '500',
  },
});

export default BannerAdComponent;
