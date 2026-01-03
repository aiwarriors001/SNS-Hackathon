import React, { useState } from 'react';
import Input from '../../UI/Input';

const SUGGESTIONS = [
    'London, UK',
    'Paris, France',
    'Tokyo, Japan',
    'New York, USA',
    'Bali, Indonesia',
    'Dubai, UAE',
    'Rome, Italy',
    'Singapore'
];

const DestinationStep = ({ data, updateData }) => {
    const [suggestions, setSuggestions] = useState([]);

    const handleChange = (e) => {
        const value = e.target.value;
        updateData('destination', value);

        if (value.length > 0) {
            const filtered = SUGGESTIONS.filter(item =>
                item.toLowerCase().includes(value.toLowerCase())
            );
            setSuggestions(filtered);
        } else {
            setSuggestions([]);
        }
    };

    const selectSuggestion = (value) => {
        updateData('destination', value);
        setSuggestions([]);
    };

    return (
        <div className="fade-in">
            <h2 className="text-2xl font-bold mb-2">Where to?</h2>
            <p className="text-slate-400 mb-6">Choose your next dream destination.</p>

            <div className="relative">
                <Input
                    id="destination"
                    label="Destination"
                    placeholder="e.g. Paris, Bali..."
                    value={data.destination || ''}
                    onChange={handleChange}
                />

                {suggestions.length > 0 && (
                    <div className="absolute top-[75px] w-full bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-10 overflow-hidden">
                        {suggestions.map((item, index) => (
                            <div
                                key={index}
                                onClick={() => selectSuggestion(item)}
                                className="px-4 py-3 hover:bg-slate-700 cursor-pointer text-slate-300 hover:text-white transition-colors border-b border-slate-700/50 last:border-none"
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="mt-8">
                <p className="text-sm text-slate-500 mb-4">Popular now</p>
                <div className="flex flex-wrap gap-3">
                    {['Tokyo', 'Paris', 'New York'].map(city => (
                        <button
                            key={city}
                            onClick={() => updateData('destination', city)}
                            className="px-4 py-2 rounded-full bg-slate-800 border border-slate-700 hover:border-sky-500 hover:text-sky-400 transition-all text-sm text-slate-400"
                        >
                            {city}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DestinationStep;
