import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  Platform,
  AppState,
} from 'react-native';
import React, {useRef, useState, useCallback, useEffect} from 'react';
import {
  TestIds,
  BannerAd,
  BannerAdSize,
  useForeground,
} from 'react-native-google-mobile-ads';
import {scale} from '../../theme/scale';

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
  adUnitId = __DEV__ ? TestIds.ADAPTIVE_BANNER : TestIds.ADAPTIVE_BANNER,
  size = 'SMART_BANNER',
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
  const [isLoading, setIsLoading] = useState(false);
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
      bannerRef.current.load();
    }
  });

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

  if (isGAM && sizes) {
    const {GAMBannerAd} = require('react-native-google-mobile-ads');
    return (
      <View
        style={{
          // height: scale(80),
          backgroundColor: debug ? '#f0f0f0' : 'transparent',
          borderWidth: debug ? 1 : 0,
          borderColor: debug ? '#ccc' : 'transparent',
          marginVertical: marginVertical,
          marginHorizontal: marginHorizontal,
          alignItems: 'center',
          justifyContent: 'center',
          width: '50%', // Container is 50% width
          alignSelf: 'center',
          ...containerStyle,
        }}>
        {debug && (
          <Text
            style={{
              fontSize: 10,
              color: '#666',
              position: 'absolute',
              top: 2,
              left: 2,
            }}>
            GAM Ad Container{' '}
            {hasError
              ? '(Error)'
              : isLoading
              ? '(Loading)'
              : isLoaded
              ? '(Loaded)'
              : '(Waiting)'}
          </Text>
        )}
        <GAMBannerAd
          ref={bannerRef}
          unitId={adUnitId}
          sizes={getBannerAdSizes(sizes)}
          requestOptions={requestOptions}
          onAdLoaded={handleAdLoaded}
          onAdFailedToLoad={handleAdFailedToLoad}
          onAdOpened={handleAdOpened}
          onAdClosed={handleAdClosed}
          onAdImpression={handleAdImpression}
          onAdClicked={handleAdClicked}
          onPaid={handlePaid}
        />
      </View>
    );
  }

  // Render regular banner ad
  return (
    <View
      style={{
        backgroundColor: debug ? '#f0f0f0' : 'transparent',
        marginVertical: marginVertical,
        marginHorizontal: marginHorizontal,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        ...containerStyle,
      }}>
      {debug && (
        <Text
          style={{
            fontSize: 10,
            color: '#666',
            position: 'absolute',
            top: 2,
            left: 2,
          }}>
          Ad Container{' '}
          {hasError
            ? '(Error)'
            : isLoading
            ? '(Loading)'
            : isLoaded
            ? '(Loaded)'
            : '(Waiting)'}
        </Text>
      )}
      <BannerAd
        ref={bannerRef}
        unitId={adUnitId}
        size={getBannerAdSize(size)}
        requestOptions={requestOptions}
        onAdLoaded={handleAdLoaded}
        onAdFailedToLoad={handleAdFailedToLoad}
        onAdOpened={handleAdOpened}
        onAdClosed={handleAdClosed}
        onAdImpression={handleAdImpression}
        onAdClicked={handleAdClicked}
        onPaid={handlePaid}
      />
    </View>
  );
};

export default BannerAdComponent;
