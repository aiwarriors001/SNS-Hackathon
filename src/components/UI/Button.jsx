import React from 'react';

const Button = ({
    children,
    variant = 'primary',
    type = 'button',
    disabled,
    onClick,
    className = ''
}) => {
    const baseStyles = `
    w-full py-2.5 px-4 rounded-lg font-medium text-sm
    transition-all duration-200
    flex justify-center items-center
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

    const variants = {
        primary: `
      bg-sky-500 hover:bg-sky-400 text-white
      shadow-[0_0_15px_rgba(14,165,233,0.3)]
      hover:shadow-[0_0_20px_rgba(14,165,233,0.5)]
    `,
        secondary: `
      bg-transparent border border-slate-600
      text-slate-300 hover:text-white hover:border-slate-400
    `,
        text: `
      bg-transparent text-sky-400 hover:text-sky-300
      p-0 h-auto justify-start w-auto
    `
    };

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {disabled && (
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            )}
            {children}
        </button>
    );
};

export default Button;
