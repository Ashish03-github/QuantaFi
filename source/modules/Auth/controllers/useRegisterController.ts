import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { validateEmail, validatePassword } from '../../../utils/validations';
import { registerUser } from '../../../redux/reducers/login/index.action';
import { useResendCode } from '../hooks';
import { useRegisterAccount } from '../hooks';
import { RootState } from '../../../redux/store';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';

const useRegisterController = () => {
    const dispatch = useDispatch();

    const [cuurentStep, setCurrentStep] = React.useState<number>(1);
    const [state, setState] = React.useState({
        email: { value: '', error: '' },
        code: { value: '', error: '' },
        password: { value: '', error: '' },
    });

    const loginReducer = useSelector((state: RootState) => state.loginReducer);
    const { registerAccountLoading, registerAccount } = useRegisterAccount();
    const { resendCodeLoading, resendCode } = useResendCode();

    React.useEffect(() => {
        if (
            !loginReducer.loading &&
            !loginReducer.error?.success &&
            loginReducer.error?.message
        ) {
            setState(prevVal => ({
                ...prevVal,
                code: {
                    ...prevVal.code,
                    error: loginReducer.error?.message ?? '',
                },
            }));

            CrashReporter.reportScreenError('Register', new Error(loginReducer.error?.message), {
                reason: 'OTP verification failed',
                screen: 'Register',
            });
        }
    }, [loginReducer]);

    const handleRegister = async () => {
        CrashReporter.logEvent('Register process started');

        try {
            if (!validateEmail(state.email.value)) {
                setState(prevVal => ({
                    ...prevVal,
                    email: {
                        value: prevVal.email.value,
                        error: 'Please enter valid email address',
                    },
                }));
                CrashReporter.logEvent('Invalid email entered during registration');
                return;
            }
            if (!validatePassword(state.password.value)) {
                setState(prevVal => ({
                    ...prevVal,
                    password: {
                        value: prevVal.password.value,
                        error:
                            'Password must be at least 8 characters long and contain a number, special character, lowercase, and uppercase letter.',
                    },
                }));
                CrashReporter.logEvent('Invalid password entered during registration');
                return;
            }

            const data = await registerAccount({
                email: state.email.value,
                password: state.password.value,
            });

            if (data?.success) {
                CrashReporter.logEvent('Registration successful, moving to next step');
                setCurrentStep(prev => prev + 1);
                setState(prev => ({
                    ...prev,
                    code: { value: '', error: '' },
                }));
            } else {
                CrashReporter.reportApiFailure('registerAccount', new Error('Registration failed'), {
                    url: '/register',
                    method: 'POST',
                    screen: 'Register',
                });
            }
        } catch (err) {
            CrashReporter.reportApiFailure('registerAccount', err, {
                url: '/register',
                method: 'POST',
                screen: 'Register',
            });
        }
    };

    const handleVerifyEmail = async () => {
        CrashReporter.logEvent('Email verification attempt started');

        try {
            if (!validateEmail(state.email.value)) {
                setState(prev => ({
                    ...prev,
                    email: { value: prev.email.value, error: 'Please enter valid email address' },
                }));
                CrashReporter.logEvent('Invalid email entered during verification');
                return;
            }
            if (state.code.value.length !== 6) {
                setState(prev => ({
                    ...prev,
                    code: { value: prev.code.value, error: 'Please enter valid secure code' },
                }));
                CrashReporter.logEvent('Invalid OTP code entered during verification');
                return;
            }

            dispatch(
                registerUser(
                    { email: state.email.value, otp: state.code.value },
                    true,
                ),
            );
            CrashReporter.logEvent('Verification code submitted');
        } catch (err) {
            CrashReporter.reportApiFailure('verifyEmail', err, {
                url: '/verify-email',
                method: 'POST',
                screen: 'Register',
            });
        }
    };

    const handleResendCode = async () => {
        CrashReporter.logEvent('Resend code attempt started');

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
                CrashReporter.logEvent('Resend code success');
                setState(prev => ({
                    ...prev,
                    code: { value: data.otp, error: '' },
                }));
            } else {
                CrashReporter.reportApiFailure('resendCode', new Error('Resend code failed'), {
                    url: '/resend-otp',
                    method: 'POST',
                    screen: 'Register',
                });
            }
        } catch (err) {
            CrashReporter.reportApiFailure('resendCode', err, {
                url: '/resend-otp',
                method: 'POST',
                screen: 'Register',
            });
        }
    };

    return {
        state,
        setState,
        cuurentStep,
        setCurrentStep,
        registerAccountLoading,
        registerAccount,
        resendCode,
        resendCodeLoading,
        handleRegister,
        handleVerifyEmail,
        handleResendCode,
        loginReducer,
    };
};

export default useRegisterController;
