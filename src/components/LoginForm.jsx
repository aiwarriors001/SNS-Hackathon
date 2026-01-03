import React, { useState } from 'react';
import Input from './UI/Input';
import Button from './UI/Button';

const LoginForm = ({ onSwitch, onLogin }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [authError, setAuthError] = useState('');

    const validate = () => {
        const newErrors = {};
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }
        if (!formData.password) {
            newErrors.password = 'Password cannot be empty';
        }
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setAuthError('');
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            // Mock success/failure
            // For demo purposes, allow any valid email/password
            onLogin(formData.email);

            // Previous strict check commented out for reference:
            /*
            if (formData.email === 'user@example.com' && formData.password === 'password') {
                onLogin(formData.email);
            } else {
                setAuthError('Invalid credentials. Please try again.');
                setFormData(prev => ({ ...prev, password: '' }));
            }
            */
        }, 1500);
    };

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
        // Clear error for field on change
        if (errors[id]) {
            setErrors(prev => ({ ...prev, [id]: '' }));
        }
    };

    return (
        <div className="fade-in w-full max-w-sm">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
                <p className="text-slate-400">Plan your next adventure</p>
            </div>

            <form onSubmit={handleSubmit}>
                <Input
                    id="email"
                    label="Email Address"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                />

                <Input
                    id="password"
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    error={errors.password}
                />

                <div className="flex justify-end mb-6">
                    <button
                        type="button"
                        onClick={() => onSwitch('forgot')}
                        className="text-sm text-sky-400 hover:text-sky-300 transition-colors"
                    >
                        Forgot Password?
                    </button>
                </div>

                {authError && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm text-center">
                        {authError}
                    </div>
                )}

                <Button
                    type="submit"
                    disabled={isLoading || !formData.email || !formData.password}
                    className="mb-4"
                >
                    {isLoading ? 'Logging in...' : 'Login'}
                </Button>
            </form>

            <div className="text-center mt-6">
                <p className="text-slate-400 text-sm">
                    Don't have an account?{' '}
                    <button
                        onClick={() => onSwitch('signup')}
                        className="text-sky-400 hover:text-sky-300 font-medium transition-colors"
                    >
                        Sign up
                    </button>
                </p>
            </div>
        </div>
    );
};

export default LoginForm;
