import React from 'react';

const ReviewStep = ({ data }) => {
    return (
        <div className="fade-in space-y-6">
            <div>
                <h2 className="text-2xl font-bold mb-2">Review Trip</h2>
                <p className="text-slate-400">Everything look good?</p>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-xl border border-white/5 space-y-4">
                {data.coverImage && (
                    <div className="w-full h-32 rounded-lg overflow-hidden mb-4">
                        <img src={data.coverImage} alt="Trip Cover" className="w-full h-full object-cover" />
                    </div>
                )}

                <div>
                    <h3 className="text-sm font-medium text-slate-500 uppercase">Trip Name</h3>
                    <p className="text-lg text-white font-medium">{data.name}</p>
                    {data.description && <p className="text-sm text-slate-400 mt-1">{data.description}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <h3 className="text-sm font-medium text-slate-500 uppercase">Destination</h3>
                        <p className="text-lg text-white">{data.destination}</p>
                    </div>
                    <div>
                        <h3 className="text-sm font-medium text-slate-500 uppercase">Dates</h3>
                        <p className="text-lg text-white">{data.startDate} - {data.endDate}</p>
                    </div>
                </div>

                <div>
                    <h3 className="text-sm font-medium text-slate-500 uppercase">Preferences</h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                        {data.preferences && data.preferences.length > 0 ? (
                            data.preferences.map(pref => (
                                <span key={pref} className="px-3 py-1 bg-sky-500/10 text-sky-400 rounded-full text-sm">
                                    {pref}
                                </span>
                            ))
                        ) : (
                            <span className="text-slate-500 italic">None selected</span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReviewStep;
