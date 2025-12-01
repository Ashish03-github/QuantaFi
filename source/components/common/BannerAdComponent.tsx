import {
  View,
  StyleSheet,
  ViewStyle,
  Platform,
  ActivityIndicator,
  Text,
  Alert,
} from 'react-native';
import React, {useRef, useState, useCallback} from 'react';
import {
  TestIds,
  BannerAd,
  BannerAdSize,
  useForeground,
} from 'react-native-google-mobile-ads';
import {scale} from '../../theme/scale';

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
  adUnitId?: string;
  size?: BannerAdSizeType;
  sizes?: BannerAdSizeType[];
  isGAM?: boolean;
  containerStyle?: ViewStyle;
  marginVertical?: number;
  marginHorizontal?: number;
  height?: number;
  requestNonPersonalizedAdsOnly?: boolean;
  keywords?: string[];
  contentUrl?: string;
  location?: {
    latitude: number;
    longitude: number;
    accuracy: number;
  };
  collapsible?: CollapsibleType;
  onAdLoaded?: () => void;
  onAdFailedToLoad?: (error: any) => void;
  onAdOpened?: () => void;
  onAdClosed?: () => void;
  onAdImpression?: () => void;
  onAdClicked?: () => void;
  onPaid?: (paidEvent: any) => void;
  autoReloadOnForeground?: boolean;
  debug?: boolean;
}

const BannerAdComponent: React.FC<BannerAdComponentProps> = ({
  adUnitId,
  size = 'ADAPTIVE_BANNER',
  sizes,
  isGAM = false,
  containerStyle,
  height,
  requestNonPersonalizedAdsOnly = true,
  keywords = [],
  contentUrl,
  location,
  collapsible = 'none',
  onAdLoaded,
  onAdFailedToLoad,
  onAdOpened,
  onAdClosed,
  onAdImpression,
  onAdClicked,
  onPaid,
  autoReloadOnForeground = true,
  debug = __DEV__,
}) => {
  const bannerRef = useRef<any>(null);
  const retryTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const retryCountRef = useRef<number>(0);
  const maxRetries = 3;
  const retryDelay = 3000; // 3 seconds
  const alertShownRef = useRef<{
    missingId: boolean;
    loadError: boolean;
    success: boolean;
  }>({
    missingId: false,
    loadError: false,
    success: false,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Helper function to check if error is NO_FILL (not a real error, just no ads available)
  const isNoFillError = (error: any): boolean => {
    const errorCode = error?.code || '';
    const errorMessage = (error?.message || '').toLowerCase();

    return (
      errorCode === 'ERROR_CODE_NO_FILL' ||
      errorCode === 'googleMobileAds/error-code-no-fill' ||
      errorCode.includes('no-fill') ||
      errorMessage.includes('no fill') ||
      errorMessage.includes('no ad was returned') ||
      errorMessage.includes('lack of ad inventory')
    );
  };

  // Helper function to get user-friendly error message
  const getErrorMessage = (error: any): string => {
    const errorCode = error?.code;
    const errorMessage = error?.message || '';

    // Common AdMob error codes and their meanings
    if (
      errorCode === 'ERROR_CODE_NETWORK_ERROR' ||
      errorMessage.includes('network')
    ) {
      return 'Network connection error. Please check your internet connection and try again.';
    }
    if (isNoFillError(error)) {
      return 'No ads available at the moment. This is normal and ads will appear when available.';
    }
    if (
      errorCode === 'ERROR_CODE_INVALID_REQUEST' ||
      errorMessage.includes('invalid')
    ) {
      return 'Invalid ad request. The ad unit ID may be incorrect or not properly configured.';
    }
    if (
      errorCode === 'ERROR_CODE_INTERNAL_ERROR' ||
      errorMessage.includes('internal')
    ) {
      return 'Internal error occurred while loading the ad. Please try again later.';
    }
    if (
      errorCode === 'ERROR_CODE_INVALID_AD_SIZE' ||
      errorMessage.includes('size')
    ) {
      return 'Invalid ad size configuration. The ad format is not supported.';
    }
    if (errorMessage.includes('test') || errorMessage.includes('TEST')) {
      return 'Test ad ID detected in production build. Please use production ad unit IDs.';
    }
    if (errorMessage.includes('timeout') || errorMessage.includes('timeout')) {
      return 'Ad request timed out. Please check your internet connection and try again.';
    }

    // Generic error message with code if available
    if (errorCode) {
      return `Ad failed to load. Error code: ${errorCode}. ${
        errorMessage || 'Please try again later.'
      }`;
    }

    return `Ad failed to load. ${
      errorMessage || 'Please check your internet connection and try again.'
    }`;
  };

  console.log('BannerAdComponent rendered with adUnitId:', size);

  const requestOptions = {
    requestNonPersonalizedAdsOnly,
    keywords,
    contentUrl,
    location,
    ...(collapsible !== 'none' && {
      networkExtras: {collapsible},
    }),
  };

  const handleAdLoaded = useCallback(() => {
    setIsLoading(false);
    setHasError(false);
    setIsLoaded(true);
    retryCountRef.current = 0; // Reset retry count on successful load

    // Clear any pending retry timeout
    if (retryTimeoutRef.current) {
      clearTimeout(retryTimeoutRef.current);
      retryTimeoutRef.current = null;
    }

    // Show success alert
    if (!alertShownRef.current.success) {
      alertShownRef.current.success = true;
      // Alert.alert(
      //   'Ad Loaded Successfully',
      //   `Advertisement is ready and will be displayed on screen.\n\nAd Unit ID: ${adUnitId?.substring(0, 30)}...`,
      //   [{text: 'OK', onPress: () => {}}]
      // );
    }

    if (debug) {
      console.log('BannerAd: Ad loaded successfully');
    }
    onAdLoaded?.();
  }, [onAdLoaded, debug, adUnitId]);

  const handleAdFailedToLoad = useCallback(
    (error: any) => {
      setIsLoading(false);
      setIsLoaded(false);

      // Always log errors in release builds for debugging
      const errorMessage =
        error?.message || error?.code || JSON.stringify(error);
      console.error('BannerAd: Failed to load:', {
        error: errorMessage,
        adUnitId,
        code: error?.code,
        domain: error?.domain,
        retryCount: retryCountRef.current,
      });

      // Retry logic: only retry if we haven't exceeded max retries
      if (retryCountRef.current < maxRetries && adUnitId) {
        retryCountRef.current += 1;
        console.log(
          `BannerAd: Retrying ad load (attempt ${retryCountRef.current}/${maxRetries})...`,
        );

        // Clear any existing timeout
        if (retryTimeoutRef.current) {
          clearTimeout(retryTimeoutRef.current);
        }

        // Retry after delay
        retryTimeoutRef.current = setTimeout(() => {
          setIsLoading(true);
          setHasError(false);
          if (bannerRef.current) {
            bannerRef.current.load();
          }
        }, retryDelay);
      } else {
        // Max retries reached - show error alert with detailed message
        const isNoFill = isNoFillError(error);
        setHasError(true);
        retryCountRef.current = 0; // Reset for next time

        // Show detailed error alert for all errors (including NO_FILL for testing purposes)
        if (!alertShownRef.current.loadError && adUnitId) {
          alertShownRef.current.loadError = true;
          const userFriendlyMessage = getErrorMessage(error);

          // Customize message for NO_FILL to be more informative
          let detailedMessage;
          if (isNoFill) {
            detailedMessage = `The advertisement will not be visible on screen right now.\n\nReason: ${userFriendlyMessage}\n\n⚠️ This is NORMAL - Your configuration is correct!\n\n• AdMob doesn't have ads available at this moment\n• Ads will appear automatically when inventory becomes available\n• Try again in 1-2 hours - ads may show up then\n• This is common for new ad units (can take 24-48 hours)\n\nAttempted ${maxRetries} times.\nAd Unit ID: ${adUnitId?.substring(
              0,
              30,
            )}...\nError Code: ${error?.code || 'Unknown'}`;
          } else {
            detailedMessage = `The advertisement will not be visible on screen.\n\nReason: ${userFriendlyMessage}\n\nAttempted ${maxRetries} times but failed to load.\n\nAd Unit ID: ${adUnitId?.substring(
              0,
              30,
            )}...\nError Code: ${error?.code || 'Unknown'}`;
          }

          // Alert.alert(
          //   isNoFill ? 'No Ads Available (Normal)' : 'Ad Failed to Load',
          //   detailedMessage,
          //   [
          //     {
          //       text: 'Retry',
          //       onPress: () => {
          //         // Reset and retry
          //         alertShownRef.current.loadError = false;
          //         retryCountRef.current = 0;
          //         setIsLoading(true);
          //         setHasError(false);
          //         if (bannerRef.current) {
          //           bannerRef.current.load();
          //         }
          //       },
          //     },
          //     {
          //       text: 'OK',
          //       style: 'cancel',
          //     },
          //   ]
          // );
        }
      }

      onAdFailedToLoad?.(error);
    },
    [onAdFailedToLoad, adUnitId],
  );

  const handleAdOpened = useCallback(() => {
    onAdOpened?.();
  }, [onAdOpened]);

  const handleAdClosed = useCallback(() => {
    onAdClosed?.();
  }, [onAdClosed]);

  const handleAdImpression = useCallback(() => {
    onAdImpression?.();
  }, [onAdImpression]);

  const handleAdClicked = useCallback(() => {
    onAdClicked?.();
  }, [onAdClicked]);

  const handlePaid = useCallback(
    (paidEvent: any) => {
      onPaid?.(paidEvent);
    },
    [onPaid],
  );

  // Map string size to BannerAdSize enum
  const getBannerAdSize = (sizeType: BannerAdSizeType): BannerAdSize => {
    switch (sizeType) {
      case 'BANNER':
        return BannerAdSize.BANNER;
      case 'LARGE_BANNER':
        return BannerAdSize.LARGE_BANNER;
      case 'MEDIUM_RECTANGLE':
        return BannerAdSize.MEDIUM_RECTANGLE;
      case 'FULL_BANNER':
        return BannerAdSize.FULL_BANNER;
      case 'LEADERBOARD':
        return BannerAdSize.LEADERBOARD;
      case 'ADAPTIVE_BANNER':
        return BannerAdSize.ADAPTIVE_BANNER;
      case 'ANCHORED_ADAPTIVE_BANNER':
        return BannerAdSize.ANCHORED_ADAPTIVE_BANNER;
      default:
        return BannerAdSize.ADAPTIVE_BANNER;
    }
  };

  const bannerSize = getBannerAdSize(size);

  // Validate ad unit ID
  React.useEffect(() => {
    // Check for missing or empty ad unit ID
    const isAdUnitIdMissing =
      !adUnitId || (typeof adUnitId === 'string' && adUnitId.trim() === '');
    if (isAdUnitIdMissing) {
      console.error('BannerAd: adUnitId is required but not provided');
      setHasError(true);
      setIsLoading(false);

      // Show alert for missing ad unit ID
      if (!alertShownRef.current.missingId) {
        alertShownRef.current.missingId = true;
        Alert.alert(
          'Ad Configuration Error',
          `The advertisement will not be visible on screen.\n\nReason: Ad unit ID is missing or empty.\n\nThe ad component requires a valid ad unit ID to display advertisements.\n\nPlease check your ad configuration and ensure the ad unit ID is properly set.`,
          [{text: 'OK'}],
        );
      }
      return;
    }

    // Reset alert flags if adUnitId becomes available
    alertShownRef.current.missingId = false;
    alertShownRef.current.success = false;
    alertShownRef.current.loadError = false;
    retryCountRef.current = 0; // Reset retry count when ad unit ID changes

    // STRICT: Check for test IDs in production
    if (!__DEV__) {
      if (
        adUnitId === TestIds.ADAPTIVE_BANNER ||
        adUnitId === TestIds.BANNER ||
        adUnitId.startsWith('test-')
      ) {
        console.error(
          'BannerAd: CRITICAL - Test ad unit ID detected in production build!',
          {
            adUnitId,
            platform: Platform.OS,
          },
        );
        setHasError(true);
        setIsLoading(false);

        // Show alert for test ID in production
        if (!alertShownRef.current.missingId) {
          alertShownRef.current.missingId = true;
          Alert.alert(
            'Ad Configuration Error',
            `The advertisement will not be visible on screen.\n\nReason: Test ad unit ID detected in production build. Test IDs are not allowed in production releases.\n\nPlease use production ad unit IDs that start with "ca-app-pub-".\n\nCurrent ID: ${adUnitId}`,
            [{text: 'OK'}],
          );
        }
        return;
      }

      // Validate production ad unit ID format
      if (!adUnitId.startsWith('ca-app-pub-')) {
        console.error('BannerAd: Invalid ad unit ID format in production!', {
          adUnitId,
          platform: Platform.OS,
        });
        setHasError(true);
        setIsLoading(false);

        // Show alert for invalid format
        if (!alertShownRef.current.missingId) {
          alertShownRef.current.missingId = true;
          Alert.alert(
            'Ad Configuration Error',
            `The advertisement will not be visible on screen.\n\nReason: Invalid ad unit ID format. Production ad IDs must start with "ca-app-pub-".\n\nCurrent ID: ${adUnitId}\n\nPlease verify your ad unit ID configuration.`,
            [{text: 'OK'}],
          );
        }
        return;
      }
    }

    // Reset error state and start loading
    setHasError(false);
    setIsLoading(true);

    if (debug) {
      console.log('BannerAd: Loading ad with unitId:', adUnitId);
    }
  }, [adUnitId, debug]);

  // Reset success alert flag when error occurs
  React.useEffect(() => {
    if (hasError) {
      alertShownRef.current.success = false;
    }
  }, [hasError]);

  // Cleanup timeout on unmount
  React.useEffect(() => {
    return () => {
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current);
      }
    };
  }, []);

  useForeground(() => {
    if (autoReloadOnForeground && Platform.OS === 'ios' && bannerRef.current) {
      setIsLoading(true);
      bannerRef.current.load();
    }
  });

  const isAdUnitIdMissing =
    !adUnitId || (typeof adUnitId === 'string' && adUnitId.trim() === '');

  // Don't render if ad unit ID is missing
  if (isAdUnitIdMissing) {
    return null;
  }

  // Don't hide component on error - let it retry or show loading state
  // The BannerAd component will handle retries internally

  return (
    <View style={[styles.container, containerStyle]}>
      {isLoading && !isLoaded && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size={'small'} color="#666" />
          <Text style={styles.loadingText}>Loading ad...</Text>
        </View>
      )}

      <View
        style={[
          styles.adContainer,
          {opacity: isLoaded ? 1 : 0},
          // Keep container in layout flow but hidden until loaded
          !isLoaded && styles.hiddenContainer,
        ]}>
        <BannerAd
          ref={bannerRef}
          unitId={adUnitId}
          size={bannerSize}
          requestOptions={requestOptions}
          onPaid={handlePaid}
          onAdLoaded={handleAdLoaded}
          onAdOpened={handleAdOpened}
          onAdClosed={handleAdClosed}
          onAdClicked={handleAdClicked}
          onAdImpression={handleAdImpression}
          onAdFailedToLoad={handleAdFailedToLoad}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: 'transparent',
    marginVertical: scale(10),
    marginHorizontal: scale(10),
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: scale(60),
    borderRadius: scale(8),
    position: 'relative',
  },
  adContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: scale(10),
    paddingHorizontal: scale(15),
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderRadius: scale(8),
    minHeight: scale(50),
  },
  loadingText: {
    marginLeft: scale(10),
    fontSize: scale(12),
    color: '#666',
    fontFamily: 'Poppins-Regular',
  },
  hiddenContainer: {
    // Keep in layout but visually hidden
    overflow: 'hidden',
  },
});

export default BannerAdComponent;
