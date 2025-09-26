// import {
//   View,
//   StyleSheet,
//   ViewStyle,
//   Platform,
//   ActivityIndicator,
//   Text,
// } from 'react-native';
// import React, {useRef, useState, useCallback} from 'react';
// import {
//   TestIds,
//   BannerAd,
//   BannerAdSize,
//   useForeground,
// } from 'react-native-google-mobile-ads';
// import {scale} from '../../theme/scale';

// export type BannerAdSizeType =
//   | 'BANNER'
//   | 'LARGE_BANNER'
//   | 'MEDIUM_RECTANGLE'
//   | 'FULL_BANNER'
//   | 'LEADERBOARD'
//   | 'SMART_BANNER'
//   | 'ADAPTIVE_BANNER'
//   | 'ANCHORED_ADAPTIVE_BANNER';

// export type CollapsibleType = 'top' | 'bottom' | 'none';

// export interface BannerAdComponentProps {
//   adUnitId?: string;
//   size?: BannerAdSizeType;
//   sizes?: BannerAdSizeType[];
//   isGAM?: boolean;
//   containerStyle?: ViewStyle;
//   marginVertical?: number;
//   marginHorizontal?: number;
//   height?: number;
//   requestNonPersonalizedAdsOnly?: boolean;
//   keywords?: string[];
//   contentUrl?: string;
//   location?: {
//     latitude: number;
//     longitude: number;
//     accuracy: number;
//   };
//   collapsible?: CollapsibleType;
//   onAdLoaded?: () => void;
//   onAdFailedToLoad?: (error: any) => void;
//   onAdOpened?: () => void;
//   onAdClosed?: () => void;
//   onAdImpression?: () => void;
//   onAdClicked?: () => void;
//   onPaid?: (paidEvent: any) => void;
//   autoReloadOnForeground?: boolean;
//   debug?: boolean;
// }

// const BannerAdComponent: React.FC<BannerAdComponentProps> = ({
//   adUnitId = TestIds.ADAPTIVE_BANNER,
//   size = 'SMART_BANNER',
//   sizes,
//   isGAM = false,
//   containerStyle,
//   height,
//   requestNonPersonalizedAdsOnly = true,
//   keywords = [],
//   contentUrl,
//   location,
//   collapsible = 'none',
//   onAdLoaded,
//   onAdFailedToLoad,
//   onAdOpened,
//   onAdClosed,
//   onAdImpression,
//   onAdClicked,
//   onPaid,
//   autoReloadOnForeground = true,
//   debug = __DEV__,
// }) => {
//   const bannerRef = useRef<any>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [hasError, setHasError] = useState(false);
//   const [isLoaded, setIsLoaded] = useState(false);

//   const requestOptions = {
//     requestNonPersonalizedAdsOnly,
//     keywords,
//     contentUrl,
//     location,
//     ...(collapsible !== 'none' && {
//       networkExtras: {collapsible},
//     }),
//   };

//   const handleAdLoaded = useCallback(() => {
//     setIsLoading(false);
//     setHasError(false);
//     setIsLoaded(true);
//     if (debug) {console.log('BannerAd: Ad loaded successfully');}
//     onAdLoaded?.();
//   }, [onAdLoaded, debug]);

//   const handleAdFailedToLoad = useCallback(
//     (error: any) => {
//       setIsLoading(false);
//       setHasError(true);
//       setIsLoaded(false);
//       if (debug) {console.error('BannerAd: Failed to load:', error);}
//       onAdFailedToLoad?.(error);
//     },
//     [onAdFailedToLoad, debug],
//   );

//   const handleAdOpened = useCallback(() => {
//     onAdOpened?.();
//   }, [onAdOpened]);

//   const handleAdClosed = useCallback(() => {
//     onAdClosed?.();
//   }, [onAdClosed]);

//   const handleAdImpression = useCallback(() => {
//     onAdImpression?.();
//   }, [onAdImpression]);

//   const handleAdClicked = useCallback(() => {
//     onAdClicked?.();
//   }, [onAdClicked]);

//   const handlePaid = useCallback(
//     (paidEvent: any) => {
//       onPaid?.(paidEvent);
//     },
//     [onPaid],
//   );

//   useForeground(() => {
//     if (autoReloadOnForeground && Platform.OS === 'ios' && bannerRef.current) {
//       setIsLoading(true);
//       bannerRef.current.load();
//     }
//   });

//   if (hasError) {
//     return null;
//   }

//   return (
//     <View style={[styles.container, containerStyle]}>
//       {isLoading && !isLoaded && (
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size={'small'} color="#666" />
//           <Text style={styles.loadingText}>Loading ad...</Text>
//         </View>
//       )}

//       <View style={[styles.adContainer, {opacity: isLoaded ? 1 : 0}]}>
//         <BannerAd
//           ref={bannerRef}
//           unitId={adUnitId}
//           size={BannerAdSize.FULL_BANNER}
//           requestOptions={{requestNonPersonalizedAdsOnly: true}}
//           onAdLoaded={handleAdLoaded}
//           onAdFailedToLoad={handleAdFailedToLoad}
//           onAdOpened={handleAdOpened}
//           onAdClosed={handleAdClosed}
//           onAdImpression={handleAdImpression}
//           onAdClicked={handleAdClicked}
//           onPaid={handlePaid}
//         />
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     width: '100%',
//     backgroundColor: 'transparent',
//     marginVertical: scale(10),
//     marginHorizontal: scale(10),
//     alignSelf: 'center',
//     alignItems: 'center',
//     justifyContent: 'center',
//     minHeight: scale(60),
//     borderRadius: scale(8),
//     position: 'relative',
//   },
//   adContainer: {
//     width: '100%',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   loadingContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: scale(10),
//     paddingHorizontal: scale(15),
//     backgroundColor: 'rgba(0, 0, 0, 0.05)',
//     borderRadius: scale(8),
//     minHeight: scale(50),
//   },
//   loadingText: {
//     marginLeft: scale(10),
//     fontSize: scale(12),
//     color: '#666',
//     fontFamily: 'Poppins-Regular',
//   },
// });

// export default BannerAdComponent;
