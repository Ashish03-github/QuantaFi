import { isErrorWithCode } from '@react-native-google-signin/google-signin';
import 'react-native-reanimated/mock';


jest.mock('react-native-linear-gradient', () => {
  const React = require('react');
  return (props) => {
    return <>{props.children}</>;
  };
});

jest.mock('react-native-device-info', () => ({
  getUniqueId: jest.fn().mockReturnValue('mock-unique-id'),
  getVersion: jest.fn().mockReturnValue('1.0.0'),
  getBuildNumber: jest.fn().mockReturnValue('100'),
  hasNotch: jest.fn().mockReturnValue(false),
  getSystemName: jest.fn().mockReturnValue('iOS'),
  getSystemVersion: jest.fn().mockReturnValue('15.0'),
  getModel: jest.fn().mockReturnValue('iPhone'),
  getBrand: jest.fn().mockReturnValue('Apple'),
  // add more as needed
}));

jest.mock('@react-navigation/stack', () => {
  return {
    createStackNavigator: jest.fn(() => ({
      Navigator: ({ children }) => children,
      Screen: ({ children }) => children,
    })),
  };
});

jest.mock('@notifee/react-native', () => ({
  requestPermission: jest.fn(() => Promise.resolve()),
  getInitialNotification: jest.fn(() => Promise.resolve(null)),
  onBackgroundEvent: jest.fn(),
  onForegroundEvent: jest.fn(() => jest.fn()),
  displayNotification: jest.fn(() => Promise.resolve()),
  createChannel: jest.fn(() => Promise.resolve('default')),
}));

jest.mock('react-native-bootsplash', () => ({
  hide: jest.fn(),
  show: jest.fn(),
  getVisibilityStatus: jest.fn().mockResolvedValue('visible'),
}));

jest.mock('@react-native-firebase/app', () => ({
  firebase: {
    app: jest.fn(() => ({ name: 'mockedApp', options: {} })),
    apps: [],
  },
  default: {
    app: jest.fn(() => ({ name: 'mockedApp', options: {} })),
    apps: [],
  },
}));

jest.mock('@react-native-firebase/analytics', () => ({
  __esModule: true,
  default: () => ({
    logEvent: jest.fn(),
    setAnalyticsCollectionEnabled: jest.fn(),
    setUserId: jest.fn(),
    setUserProperties: jest.fn(),
    setUserProperty: jest.fn(),
  }),
}));

jest.mock('@react-native-firebase/crashlytics', () => ({
  __esModule: true,
  default: () => ({
    log: jest.fn(),
    recordError: jest.fn(),
    setAttribute: jest.fn(),
    setUserId: jest.fn(),
  }),
}));

jest.mock('@react-native-firebase/messaging', () => () => ({
  hasPermission: jest.fn(() => Promise.resolve(true)),
  requestPermission: jest.fn(() => Promise.resolve(true)),
  getToken: jest.fn(() => Promise.resolve('mock-token')),
  onMessage: jest.fn(() => jest.fn()),
  setBackgroundMessageHandler: jest.fn(),
  onNotificationOpenedApp: jest.fn(() => jest.fn()),
  getInitialNotification: jest.fn(() => Promise.resolve(null)),
}));

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

jest.mock('react-native-gesture-handler', () => {
  const View = require('react-native').View;
  return {
    GestureHandlerRootView: View,
    GestureDetector: View,
    Gesture: {
      Tap: () => ({}),
      LongPress: () => ({}),
      Pan: () => ({}),
      Fling: () => ({}),
      Pinch: () => ({}),
      Rotation: () => ({}),
      Race: jest.fn(),
      Simultaneous: jest.fn(),
      Exclusive: jest.fn(),
    },
    gestureHandlerRootHOC: Component => Component,
    ScrollView: View,
    Slider: View,
    Switch: View,
    TextInput: View,
    ToolbarAndroid: View,
    TouchableHighlight: View,
    TouchableNativeFeedback: View,
    TouchableOpacity: View,
    TouchableWithoutFeedback: View,
    View: View,
  };
});

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({ navigate: jest.fn() }),
    useFocusEffect: (callback) => callback(),
    useRoute:jest.fn(),
    createNavigatorFactory: jest.fn(() => jest.fn()),
  };
});

jest.mock('@react-native-firebase/auth', () => ({
  __esModule: true,
  default: {
    currentUser: { uid: '12345', email: 'test@example.com' },
    signInWithCredential: jest.fn(() => Promise.resolve()),
    signOut: jest.fn(() => Promise.resolve()),
    onAuthStateChanged: jest.fn(() => jest.fn()),
  },
}));

jest.mock('@react-native-google-signin/google-signin', () => ({
  GoogleSignin: {
    configure:jest.fn().mockResolvedValue({
      webClientId: '123456',
      iosClientId: '123456',
      forceCodeForRefreshToken: true,
    }),
    hasPlayServices: jest.fn().mockResolvedValue(true),
    signIn: jest.fn().mockResolvedValue({
      data: {
        idToken: 'mock-id-token',
      },
      user: {
        email: 'test@example.com',
      },
    }),
  },
  isSuccessResponse: jest.fn().mockReturnValue(true),
  isErrorWithCode: jest.fn().mockReturnValue(false),
  statusCodes: {
    IN_PROGRESS: 'SIGN_IN_IN_PROGRESS',
    PLAY_SERVICES_NOT_AVAILABLE: 'PLAY_SERVICES_NOT_AVAILABLE',
  },
}));

jest.mock('@invertase/react-native-apple-authentication', () => ({
  isSupported: true,
  AppleButton: 'AppleButton',
  appleAuth: {
    performRequest: jest.fn(),
    Operation: { LOGIN: 'LOGIN' },
    Scope: { EMAIL: 'EMAIL', FULL_NAME: 'FULL_NAME' },
  },
}));

jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    setItem: jest.fn(),
    getItem: jest.fn(),
    removeItem: jest.fn(),
    clear: jest.fn(),
  },
}));

jest.mock('@react-native-community/netinfo', () => ({
  addEventListener: jest.fn(),
  fetch: jest.fn(() => Promise.resolve({ isConnected: true })),
}));
