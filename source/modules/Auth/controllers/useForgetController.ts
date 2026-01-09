import React from 'react';
import { validateEmail, validatePassword } from '../../../utils/validations';
import { useChangeForgotPassword, useCheckEmail, useResendCode, useVerifyCode } from '../hooks';
import { DrawerNavigation } from '../../../navigation';
import { useNavigation } from '@react-navigation/native';
import { IForgotPasswordState } from '../Index';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';
import { getCrashlytics } from '@react-native-firebase/crashlytics';

const crashlytics = getCrashlytics();

const useForgetController = () => {
    const navigation = useNavigation<DrawerNavigation>();
    const [currentStep, setCurrentStep] = React.useState<number>(1);
    const [state, setState] = React.useState<IForgotPasswordState>({
        email: { value: '', error: '' },
        code: { value: '', error: '' },
        password: { value: '', error: '' },
    });

    const { forgotPasswordLoading, checkEmail } = useCheckEmail();
    const { resendCodeLoading, resendCode } = useResendCode();
    const { verifyCodeLoading, verifyCode } = useVerifyCode();
    const { changePasswordLoading, changePassword } = useChangeForgotPassword();

    const resetForgotPasswordFlow = React.useCallback(() => {
        setCurrentStep(1);
        setState({
            email: { value: '', error: '' },
            code: { value: '', error: '' },
            password: { value: '', error: '' },
        });
        CrashReporter.logEvent('Forgot password flow reset');
    }, []);

    const handleVerifyEmail = async () => {
        CrashReporter.logEvent('Forgot password - email verification started');

        try {
            if (!validateEmail(state.email.value)) {
                setState(prev => ({
                    ...prev,
                    email: { value: prev.email.value, error: 'Please enter valid email address' },
                }));
                CrashReporter.logEvent('Invalid email entered for forgot password');
                return;
            }

            const data = await checkEmail({ email: state.email.value });
            if (data?.success) {
                setCurrentStep(prev => prev + 1);
                setState(prev => ({ ...prev, code: { value: '', error: '' } }));

                CrashReporter.logEvent('Forgot password - email verified successfully');
            }
        } catch (err) {
            CrashReporter.reportApiFailure('checkEmail', err, {
                screen: 'ForgotPassword',
                reason: 'Email verification failed',
                method: 'POST',
                url: '/auth/forgot-password',
            });
        }
    };

    const handleResendEmail = async () => {
        CrashReporter.logEvent('Forgot password - resend code started');

        try {
            if (!validateEmail(state.email.value)) {
                setState(prev => ({
                    ...prev,
                    email: { value: prev.email.value, error: 'Please enter valid email address' },
                }));
                CrashReporter.logEvent('Invalid email entered for resend code');
                return;
            }

            const data = await resendCode({ email: state.email.value });
            if (data?.success) {
                setState(prev => ({ ...prev, code: { value: '', error: '' } }));
                CrashReporter.logEvent('Forgot password - resend code success');
            }
        } catch (err) {
            CrashReporter.reportApiFailure('resendCode', err, {
                screen: 'ForgotPassword',
                reason: 'Resend code failed',
                method: 'POST',
                url: '/auth/resend-otp',
            });
        }
    };

    const handleVerifyCode = async () => {
        CrashReporter.logEvent('Forgot password - OTP verification started');

        try {
            if (!validateEmail(state.email.value)) {
                setState(prev => ({
                    ...prev,
                    email: { value: prev.email.value, error: 'Please enter valid email address' },
                }));
                return;
            } else if (state.code.value.length !== 6) {
                setState(prev => ({
                    ...prev,
                    code: { value: prev.code.value, error: 'Please enter valid secure code' },
                }));
                CrashReporter.logEvent('Invalid OTP entered for forgot password');
                return;
            }

            const data = await verifyCode({ email: state.email.value, otp: state.code.value });
            if (data?.success) {
                setState(prev => ({ ...prev, code: { value: '', error: '' } }));
                setCurrentStep(prev => prev + 1);

                CrashReporter.logEvent('Forgot password - OTP verified successfully');
            }
        } catch (err) {
            CrashReporter.reportApiFailure('verifyCode', err, {
                screen: 'ForgotPassword',
                reason: 'OTP verification failed',
                method: 'POST',
                url: '/auth/verify-otp',
            });
        }
    };

    const handleChangePassword = async () => {
        CrashReporter.logEvent('Forgot password - change password attempt started');

        try {
            let hasError = false;
            let newState = { ...state };
            if (!state.email.value || !validateEmail(state.email.value)) {
                hasError = true;
                newState.email = { ...newState.email, error: 'Please enter valid email address' };
            } else {
                newState.email = { ...newState.email, error: '' };
            }
            newState.code = { ...newState.code, error: '' };

            if (!state.password.value || !validatePassword(state.password.value)) {
                hasError = true;
                newState.password = {
                    ...newState.password,
                    error:
                        'Password must be at least 8 characters long and contain a number, special char, lowercase, uppercase.',
                };
            } else {
                newState.password = { ...newState.password, error: '' };
            }

            setState(newState);

            const data = await changePassword({
                email: state.email.value,
                newPassword: state.password.value,
            });

            if (data?.success) {
                CrashReporter.logEvent('Forgot password - password reset success');
                navigation.navigate('Login');
            } else {
                if (data?.message) {
                    setState(prev => ({
                        ...prev,
                        password: {
                            ...prev.password,
                            error: data.message || 'Failed to reset password',
                        },
                    }));
                }
            }
        } catch (err) {
            CrashReporter.reportApiFailure('changePassword', err, {
                screen: 'ForgotPassword',
                reason: 'Password reset failed',
                method: 'PUT',
                url: '/auth/reset-password',
            });
            setState(prev => ({
                ...prev,
                password: {
                    ...prev.password,
                    error: 'An error occurred while resetting password. Please try again.',
                },
            }));
        }
    };

    return {
        navigation,
        currentStep,
        state,
        setState,
        handleVerifyEmail,
        handleResendEmail,
        handleVerifyCode,
        handleChangePassword,
        resetForgotPasswordFlow,
        forgotPasswordLoading,
        resendCodeLoading,
        verifyCodeLoading,
        changePasswordLoading,
    };
};

export default useForgetController;
