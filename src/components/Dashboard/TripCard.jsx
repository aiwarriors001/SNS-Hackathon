import React from 'react';
import Button from '../UI/Button';

const TripCard = ({ trip, onViewDetails, onEdit, onDelete }) => {
    return (
        <div className="bg-slate-800/50 backdrop-blur-sm border border-white/5 rounded-xl overflow-hidden hover:border-sky-500/30 transition-all group flex flex-col h-full">
            {/* Cover Image Header */}
            <div className="h-32 bg-slate-700 relative overflow-hidden">
                {trip.coverImage ? (
                    <img
                        src={trip.coverImage}
                        alt={trip.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                        <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                    </div>
                )}
                <div className="absolute top-3 right-3">
                    <span className={`
                        px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md shadow-sm
                        ${trip.status === 'Upcoming' ? 'bg-sky-500/20 text-sky-200 border border-sky-500/30' : 'bg-slate-800/50 text-slate-300 border border-white/10'}
                    `}>
                        {trip.status}
                    </span>
                </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
                <div className="mb-4 flex-1">
                    <h3 className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors truncate">
                        {trip.name || trip.destination}
                    </h3>
                    <p className="text-sky-400/80 text-xs font-medium uppercase tracking-wider mb-1">
                        {trip.destination}
                    </p>
                    <p className="text-slate-400 text-sm mt-1">{trip.dates}</p>
                </div>

                <div className="flex gap-2 mt-auto">
                    <Button
                        variant="primary"
                        className="!py-2 !text-xs !w-auto flex-1"
                        onClick={() => onViewDetails(trip)}
                    >
                        View
                    </Button>
                    <Button
                        variant="secondary"
                        className="!py-2 !text-xs !w-auto flex-1"
                        onClick={() => onEdit(trip)}
                    >
                        Edit
                    </Button>

                    <a
                        href={`/itinerary/index.html?tripId=${trip.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center px-3 py-2 rounded-lg bg-sky-500/10 text-sky-400 hover:bg-sky-500/20 hover:text-sky-300 transition-colors border border-sky-500/20"
                        title="Open Advanced Planner"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0121 18.382V7.618a1 1 0 01-1.447-.894L15 7m0 13V7m0 0L9 7"></path>
                        </svg>
                    </a>

                    <button
                        onClick={() => {
                            if (window.confirm('Are you sure you want to delete this trip?')) {
                                onDelete(trip.id);
                            }
                        }}
                        className="px-3 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-colors border border-red-500/20"
                        title="Delete Trip"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TripCard;
