import { GoogleSignin } from '@react-native-google-signin/google-signin';
import {
    GOOGLE_WEB_CLIENT_ID,
    GOOGLE_ANDROID_CLIENT_ID,
    GOOGLE_IOS_CLIENT_ID,
} from '@env';

export function configureGoogleSignIn(){
    GoogleSignin.configure({
        offlineAccess: true,
        scopes: ['profile', 'email'],
        forceCodeForRefreshToken: true,
        webClientId:'739922298425-ptddkpd5rt8gg2kqoaf4t87ih2941nk3.apps.googleusercontent.com',
    });
}
