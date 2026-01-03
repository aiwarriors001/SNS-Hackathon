import React, { useState } from 'react';
import Button from '../UI/Button';
import TripBudget from './TripBudget';
import TripTimeline from '../TripTimeline/TripTimeline';

const TripDetails = ({ trip, onBack, onEdit, onUpdateTrip }) => {
    const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'budget' | 'timeline'

    if (!trip) return <div className="text-white p-10 text-center">Error: No trip data found. <button onClick={onBack} className="text-sky-400 underine">Back</button></div>;

    const renderOverview = () => (
        <div className="space-y-8 animate-fade-in-up">
            {/* Dates Section */}
            <div>
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-3">Travel Dates</h3>
                <div className="flex gap-4">
                    <div className="bg-slate-900/50 p-4 rounded-xl border border-white/5 flex-1">
                        <p className="text-xs text-slate-400 mb-1">Start Date</p>
                        <p className="font-medium text-white">{trip.startDate || 'TBD'}</p>
                    </div>
                    <div className="bg-slate-900/50 p-4 rounded-xl border border-white/5 flex-1">
                        <p className="text-xs text-slate-400 mb-1">End Date</p>
                        <p className="font-medium text-white">{trip.endDate || 'TBD'}</p>
                    </div>
                </div>
            </div>

            {/* Preferences Section */}
            <div>
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-3">Travel Style</h3>
                <div className="flex flex-wrap gap-2">
                    {trip.preferences && trip.preferences.length > 0 ? (
                        trip.preferences.map((pref, idx) => (
                            <span
                                key={idx}
                                className="px-4 py-2 bg-slate-700/50 text-slate-200 border border-white/5 rounded-lg text-sm"
                            >
                                {pref}
                            </span>
                        ))
                    ) : (
                        <span className="text-slate-500 italic">No preferences selected</span>
                    )}
                </div>
            </div>

            {/* Description Section if available */}
            {trip.description && (
                <div>
                    <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-3">About this trip</h3>
                    <p className="text-slate-300 leading-relaxed bg-slate-900/30 p-4 rounded-xl border border-white/5">
                        {trip.description}
                    </p>
                </div>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
            <div className="w-full max-w-4xl fade-in">
                {/* Header Actions */}
                <div className="flex justify-between items-center mb-6">
                    <Button variant="text" onClick={onBack} className="!w-auto text-slate-400 hover:text-white">
                        ← Back to Dashboard
                    </Button>
                    <div className="bg-sky-500/10 text-sky-400 px-4 py-1 rounded-full text-sm font-medium border border-sky-500/20">
                        {trip.status}
                    </div>
                </div>

                {/* Main Content */}
                <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                    {/* Hero Image */}
                    <div className="h-64 relative bg-slate-800">
                        {trip.coverImage ? (
                            <img src={trip.coverImage} alt={trip.name} className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-sky-900 to-slate-900 flex items-center justify-center">
                                <span className="text-6xl">✈️</span>
                            </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                        <div className="absolute bottom-0 left-0 p-8 w-full">
                            <h1 className="text-4xl font-bold text-white mb-2 shadow-sm">{trip.name || trip.destination}</h1>
                            <div className="flex items-center gap-2 text-sky-300">
                                <span className="font-medium bg-sky-500/20 px-3 py-1 rounded-full text-sm border border-sky-500/20 backdrop-blur-sm">
                                    {trip.destination}
                                </span>
                                <span className="text-slate-300">•</span>
                                <span className="text-slate-200">{trip.dates}</span>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="border-b border-white/5 px-8 flex gap-8">
                        <button
                            onClick={() => setActiveTab('overview')}
                            className={`py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'overview'
                                ? 'border-sky-500 text-sky-400'
                                : 'border-transparent text-slate-400 hover:text-white'
                                }`}
                        >
                            Overview
                        </button>
                        <button
                            onClick={() => setActiveTab('budget')}
                            className={`py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'budget'
                                ? 'border-sky-500 text-sky-400'
                                : 'border-transparent text-slate-400 hover:text-white'
                                }`}
                        >
                            Budget & Costs
                        </button>
                        <button
                            onClick={() => setActiveTab('timeline')}
                            className={`py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'timeline'
                                ? 'border-sky-500 text-sky-400'
                                : 'border-transparent text-slate-400 hover:text-white'
                                }`}
                        >
                            Timeline & Activities
                        </button>
                    </div>

                    <div className="p-8 min-h-[400px]">
                        {activeTab === 'overview' && renderOverview()}
                        {activeTab === 'budget' && <TripBudget trip={trip} onUpdateTrip={onUpdateTrip} />}
                        {activeTab === 'timeline' && <TripTimeline trip={trip} onUpdateTrip={onUpdateTrip} />}

                        {/* Footer Actions (Only show on Overview for now, logic differs for Budget) */}
                        {activeTab === 'overview' && (
                            <div className="mt-10 pt-6 border-t border-white/5 flex gap-4">
                                <Button onClick={() => onEdit(trip)} variant="primary">
                                    Edit Trip Details
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TripDetails;
