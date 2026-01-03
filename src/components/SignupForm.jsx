import React, { useState } from 'react';
import Input from './UI/Input';
import Button from './UI/Button';

const SignupForm = ({ onSwitch }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const validate = () => {
        const newErrors = {};
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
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
            setIsSuccess(true);

            // Redirect to login after 2 seconds
            setTimeout(() => {
                onSwitch('login');
            }, 2000);
        }, 1500);
    };

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
        if (errors[id]) {
            setErrors(prev => ({ ...prev, [id]: '' }));
        }
    };

    if (isSuccess) {
        return (
            <div className="fade-in w-full max-w-sm text-center">
                <div className="mb-6 flex justify-center">
                    <div className="h-16 w-16 bg-green-500/20 rounded-full flex items-center justify-center text-green-400">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                    </div>
                </div>
                <h2 className="text-2xl font-bold mb-2">Success!</h2>
                <p className="text-slate-300 mb-2">
                    Account created successfully.
                </p>
                <p className="text-slate-400 text-sm">
                    Redirecting to login...
                </p>
            </div>
        );
    }

    return (
        <div className="fade-in w-full max-w-sm">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">Create Account</h2>
                <p className="text-slate-400">Start your journey with us</p>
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
                    placeholder="Min 6 characters"
                    value={formData.password}
                    onChange={handleChange}
                    error={errors.password}
                />

                <Input
                    id="confirmPassword"
                    label="Confirm Password"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    error={errors.confirmPassword}
                />

                <Button
                    type="submit"
                    disabled={isLoading || !formData.email || !formData.password}
                    className="mt-6 mb-4"
                >
                    {isLoading ? 'Creating Account...' : 'Sign Up'}
                </Button>
            </form>

            <div className="text-center mt-6">
                <p className="text-slate-400 text-sm">
                    Already have an account?{' '}
                    <button
                        type="button"
                        onClick={() => onSwitch('login')}
                        className="text-sky-400 hover:text-sky-300 font-medium transition-colors"
                    >
                        Log in
                    </button>
                </p>
            </div>
        </div>
    );
};

export default SignupForm;
