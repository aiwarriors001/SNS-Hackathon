import React from 'react';

const PREFERENCES = [
    { id: 'relaxing', label: 'Relaxing', icon: '🧘' },
    { id: 'adventure', label: 'Adventure', icon: '🏔️' },
    { id: 'culture', label: 'Culture', icon: '🏛️' },
    { id: 'foodie', label: 'Foodie', icon: '🍜' },
    { id: 'nature', label: 'Nature', icon: '🌿' },
    { id: 'luxury', label: 'Luxury', icon: '💎' },
    { id: 'shopping', label: 'Shopping', icon: '🛍️' },
    { id: 'nightlife', label: 'Nightlife', icon: '🎉' },
];

const PreferencesStep = ({ data, updateData }) => {
    const selected = data.preferences || [];

    const togglePreference = (id) => {
        let newSelected;
        if (selected.includes(id)) {
            newSelected = selected.filter(item => item !== id);
        } else {
            newSelected = [...selected, id];
        }
        updateData('preferences', newSelected);
    };

    return (
        <div className="fade-in">
            <h2 className="text-2xl font-bold mb-2">Travel Style</h2>
            <p className="text-slate-400 mb-6">What kind of trip is this?</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {PREFERENCES.map(pref => {
                    const isSelected = selected.includes(pref.id);
                    return (
                        <button
                            key={pref.id}
                            onClick={() => togglePreference(pref.id)}
                            className={`
                p-4 rounded-xl border transition-all duration-200 flex flex-col items-center gap-2
                ${isSelected
                                    ? 'bg-sky-500/20 border-sky-500 text-sky-400 shadow-[0_0_10px_rgba(14,165,233,0.2)]'
                                    : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'}
              `}
                        >
                            <span className="text-2xl">{pref.icon}</span>
                            <span className="font-medium text-sm">{pref.label}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default PreferencesStep;
