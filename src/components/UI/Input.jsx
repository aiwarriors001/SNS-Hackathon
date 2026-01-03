import React from 'react';

const Input = ({
    label,
    type = 'text',
    id,
    value,
    onChange,
    error,
    ...props
}) => {
    return (
        <div className="mb-4 w-full">
            {label && (
                <label
                    htmlFor={id}
                    className="block text-sm font-medium text-slate-300 mb-1.5"
                >
                    {label}
                </label>
            )}
            <input
                type={type}
                id={id}
                value={value}
                onChange={onChange}
                className={`
          w-full px-4 py-2.5 rounded-lg
          bg-slate-800/50 border 
          text-slate-100 placeholder-slate-500
          transition-all duration-200 outline-none
          focus:ring-2 focus:ring-sky-500/50
          ${error
                        ? 'border-red-500/50 focus:border-red-500'
                        : 'border-slate-700 focus:border-sky-500'}
        `}
                {...props}
            />
            {error && (
                <p className="mt-1 text-xs text-red-400 fade-in">
                    {error}
                </p>
            )}
        </div>
    );
};

export default Input;
