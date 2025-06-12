import { 
    getAuth, 
    revokeAccessToken, 
    AppleAuthProvider, 
    signInWithCredential 
} from '@react-native-firebase/auth';
import { appleAuth, AppleRequestResponse, } from '@invertase/react-native-apple-authentication';

export async function signInWithApple() {
    try {
        // Start the sign-in request
        const appleAuthRequestResponse = await appleAuth.performRequest({
            requestedOperation: appleAuth.Operation.LOGIN,
            requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
        });

        const { user, email, fullName, identityToken, authorizationCode } = appleAuthRequestResponse;

        if (!identityToken) {
        // console.log('===========Apple Sign-In Failed: No identity token');
        return;
        }

        // Successful sign-in
        // console.log('===========Apple Sign-In Success==========', appleAuthRequestResponse );
        return appleAuthRequestResponse

    } catch (error: any) {
        // Error handling
        switch (error.code) {
            case appleAuth.Error.CANCELED:
                // console.log('===========Apple Sign-In Canceled by User==========');
                break;
            case appleAuth.Error.UNKNOWN:
                // console.log('===========Apple Sign-In Unknown Error==========', error);
            default:
                // console.log('===========Apple Sign-In Error==========', error);
                break;
        }
    }

};



export async function revokeSignInWithAppleToken() {
  // Get an authorizationCode from Apple
  const { authorizationCode } = await appleAuth.performRequest({
    requestedOperation: appleAuth.Operation.REFRESH,
  });

  // Ensure Apple returned an authorizationCode
  if (!authorizationCode) {
    throw new Error('Apple Revocation failed - no authorizationCode returned');
  }

  // Revoke the token
  return revokeAccessToken(getAuth(), authorizationCode);
}