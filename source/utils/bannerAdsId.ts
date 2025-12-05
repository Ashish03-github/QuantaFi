
// import { Platform } from 'react-native';
// import { TestIds } from 'react-native-google-mobile-ads';

// const isDev = __DEV__;
// const adUnits = {
//     dashboardBanner: isDev ? TestIds.ADAPTIVE_BANNER : Platform.select({
//         android: 'ca-app-pub-6560495237687019/8281634797',
//         ios: 'ca-app-pub-6560495237687019/1666795996',
//     }),
//     savingsBanner: isDev ? TestIds.ADAPTIVE_BANNER : Platform.select({
//         android: 'ca-app-pub-6560495237687019/1862237111',
//         ios: 'ca-app-pub-6560495237687019/6727550981',
//     }),
//     expensesBanner: isDev ? TestIds.ADAPTIVE_BANNER : Platform.select({
//         android: 'ca-app-pub-6560495237687019/8989880102',
//         ios: 'ca-app-pub-6560495237687019/4216937717',
//     }),
//     budgetBanner: isDev ? TestIds.ADAPTIVE_BANNER : Platform.select({
//         android: 'ca-app-pub-6560495237687019/6034745402',
//         ios: 'ca-app-pub-6560495237687019/7912640143',
//     }),
//     billsBanner: isDev ? TestIds.ADAPTIVE_BANNER : Platform.select({
//         android: 'ca-app-pub-6560495237687019/6363716762',
//         ios: 'ca-app-pub-6560495237687019/7573728793',
//     }),
//     addBillsBanner: isDev ? TestIds.ADAPTIVE_BANNER : Platform.select({
//         android: 'ca-app-pub-6560495237687019/4979355040',
//         ios: 'ca-app-pub-6560495237687019/9045720426',
//     }),
//     addDebtsBanner: isDev ? TestIds.ADAPTIVE_BANNER : Platform.select({
//         android: 'ca-app-pub-6560495237687019/8918600059',
//         ios: 'ca-app-pub-6560495237687019/8695238771',
//     }),
//     goalsDetailsBanner: isDev ? TestIds.ADAPTIVE_BANNER : Platform.select({
//         android: 'ca-app-pub-6560495237687019/9110171741',
//         ios: 'ca-app-pub-6560495237687019/9816748751',
//     }),
//     debtManagementBanner: isDev ? TestIds.ADAPTIVE_BANNER : Platform.select({
//         android: 'ca-app-pub-6560495237687019/7797090074',
//         ios: 'ca-app-pub-6560495237687019/3909815954',
//     }),
//     notificationBanner: isDev ? TestIds.ADAPTIVE_BANNER : Platform.select({
//         android: 'ca-app-pub-6560495237687019/1338674695',
//         ios: 'ca-app-pub-6560495237687019/4588472809',
//     }),
//     profileBanner: isDev ? TestIds.ADAPTIVE_BANNER : Platform.select({
//         android: 'ca-app-pub-6560495237687019/9062070285',
//         ios: 'ca-app-pub-6560495237687019/6599558477',
//     }),
// };

import { Platform } from 'react-native';
import { TestIds } from 'react-native-google-mobile-ads';
const isDev = __DEV__;

const getProductionAdUnitId = (androidId: string, iosId: string): string => {
    const adUnitId = Platform.select({
        android: androidId,
        ios: iosId,
    });

    if (!adUnitId) {
        console.error('Ad unit ID not found for platform:', Platform.OS);
        return '';
    }

    if (!isDev) {
        if (adUnitId === TestIds.ADAPTIVE_BANNER ||
            adUnitId === TestIds.BANNER ||
            adUnitId.startsWith('test-') ||
            adUnitId.includes('TEST_') ||
            adUnitId.includes('test-')) {
            console.error('ERROR: Test ad unit ID detected in production build! Rejecting.', {
                adUnitId,
                platform: Platform.OS,
            });
            return '';
        }

        if (!adUnitId.startsWith('ca-app-pub-')) {
            console.error('ERROR: Invalid ad unit ID format in production!', {
                adUnitId,
                platform: Platform.OS,
            });
            return '';
        }
    }

    return adUnitId;
};

// Helper function to ensure production IDs are always used in production
const getAdUnitId = (androidId: string, iosId: string): string => {
    // isDev
    if (true) {
        return TestIds.ADAPTIVE_BANNER;
    }
    const productionId = getProductionAdUnitId(androidId, iosId);
    if (productionId && (
        productionId === TestIds.ADAPTIVE_BANNER ||
        productionId === TestIds.BANNER ||
        productionId.startsWith('test-')
    )) {
        console.error('CRITICAL: Test ID detected in production! Returning empty string.');
        return '';
    }
    return productionId;
};

const adUnits = {
    dashboardBanner: getAdUnitId(
        'ca-app-pub-6560495237687019/8281634797',
        'ca-app-pub-6560495237687019/1666795996'
    ),
    savingsBanner: getAdUnitId(
        'ca-app-pub-6560495237687019/1862237111',
        'ca-app-pub-6560495237687019/6727550981'
    ),
    expensesBanner: getAdUnitId(
        'ca-app-pub-6560495237687019/8989880102',
        'ca-app-pub-6560495237687019/4216937717'
    ),
    budgetBanner: getAdUnitId(
        'ca-app-pub-6560495237687019/6034745402',
        'ca-app-pub-6560495237687019/7912640143'
    ),
    billsBanner: getAdUnitId(
        'ca-app-pub-6560495237687019/6363716762',
        'ca-app-pub-6560495237687019/7573728793'
    ),
    addBillsBanner: getAdUnitId(
        'ca-app-pub-6560495237687019/4979355040',
        'ca-app-pub-6560495237687019/9045720426'
    ),
    addDebtsBanner: getAdUnitId(
        'ca-app-pub-6560495237687019/8918600059',
        'ca-app-pub-6560495237687019/8695238771'
    ),
    goalsDetailsBanner: getAdUnitId(
        'ca-app-pub-6560495237687019/9110171741',
        'ca-app-pub-6560495237687019/9816748751'
    ),
    debtManagementBanner: getAdUnitId(
        'ca-app-pub-6560495237687019/7797090074',
        'ca-app-pub-6560495237687019/3909815954'
    ),
    notificationBanner: getAdUnitId(
        'ca-app-pub-6560495237687019/1338674695',
        'ca-app-pub-6560495237687019/4588472809'
    ),
    profileBanner: getAdUnitId(
        'ca-app-pub-6560495237687019/9062070285',
        'ca-app-pub-6560495237687019/6599558477'
    ),
};

export default adUnits;
