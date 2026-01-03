import React, { useState } from 'react';
import Input from './UI/Input';
import Button from './UI/Button';

const ForgotPasswordForm = ({ onSwitch }) => {
    // Steps: 'EMAIL' | 'OTP' | 'PASSWORD' | 'SUCCESS'
    const [step, setStep] = useState('EMAIL');

    // Form Data
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');

    // UI State
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSendOtp = (e) => {
        e.preventDefault();
        setError('');

        if (!email) return setError('Email is required');
        if (!/\S+@\S+\.\S+/.test(email)) return setError('Invalid email format');

        setIsLoading(true);
        // Mock API Call
        setTimeout(() => {
            setIsLoading(false);
            setStep('OTP');
        }, 1500);
    };

    const handleVerifyOtp = (e) => {
        e.preventDefault();
        setError('');

        if (otp !== '1234') return setError('Invalid OTP. Use 1234 for demo.');

        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setStep('PASSWORD');
        }, 1000);
    };

    const handleResetPassword = (e) => {
        e.preventDefault();
        setError('');

        if (newPassword.length < 6) return setError('Password must be at least 6 characters');

        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setStep('SUCCESS');
        }, 1500);
    };

    // Render Steps
    if (step === 'SUCCESS') {
        return (
            <div className="fade-in w-full max-w-sm text-center">
                <div className="place-items-center flex justify-center mb-6">
                    <div className="h-16 w-16 bg-green-500/20 rounded-full flex items-center justify-center text-green-400">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                    </div>
                </div>
                <h2 className="text-2xl font-bold mb-2">Password Updated!</h2>
                <p className="text-slate-400 mb-8">
                    Your password has been securely reset. You can now log in with your new credentials.
                </p>
                <Button onClick={() => onSwitch('login')} variant="primary">
                    Back to Login
                </Button>
            </div>
        );
    }

    return (
        <div className="fade-in w-full max-w-sm">
            <div className="mb-8">
                <button
                    onClick={() => onSwitch('login')}
                    className="text-slate-500 hover:text-slate-300 flex items-center mb-6 transition-colors"
                >
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                    </svg>
                    Back to Login
                </button>

                <h2 className="text-3xl font-bold mb-2">
                    {step === 'EMAIL' && 'Reset Password'}
                    {step === 'OTP' && 'Enter OTP'}
                    {step === 'PASSWORD' && 'New Password'}
                </h2>
                <p className="text-slate-400">
                    {step === 'EMAIL' && 'Enter your email to receive a code'}
                    {step === 'OTP' && `Code sent to ${email}`}
                    {step === 'PASSWORD' && 'Create a strong new password'}
                </p>
            </div>

            <form onSubmit={
                step === 'EMAIL' ? handleSendOtp :
                    step === 'OTP' ? handleVerifyOtp :
                        handleResetPassword
            }>
                {step === 'EMAIL' && (
                    <Input
                        id="email"
                        label="Email Address"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={error}
                    />
                )}

                {step === 'OTP' && (
                    <div className="space-y-4">
                        <Input
                            id="otp"
                            label="Verification Code"
                            placeholder="Enter 1234"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            error={error}
                            className="bg-slate-800 border-slate-700 text-center text-2xl tracking-widest"
                        />
                        <div className="text-center text-sm">
                            <span className="text-slate-500">Didn't receive code? </span>
                            <button type="button" className="text-sky-400 hover:text-sky-300">Resend</button>
                        </div>
                    </div>
                )}

                {step === 'PASSWORD' && (
                    <Input
                        id="newPassword"
                        label="New Password"
                        type="password"
                        placeholder="••••••••"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        error={error}
                    />
                )}

                <Button
                    type="submit"
                    disabled={isLoading}
                    className="mt-6"
                >
                    {isLoading ? 'Processing...' : (
                        step === 'EMAIL' ? 'Send OTP' :
                            step === 'OTP' ? 'Verify Code' :
                                'Update Password'
                    )}
                </Button>
            </form>
        </div>
    );
};

export default ForgotPasswordForm;
