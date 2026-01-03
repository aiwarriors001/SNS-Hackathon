import React, { useState } from 'react';
import Button from '../UI/Button';
import TripCard from './TripCard';
import DestinationCard from './DestinationCard';

const MOCK_TRIPS = [
    // Uncomment to test active state
    // { id: 1, destination: 'Bali, Indonesia', dates: 'Aug 12 - Aug 19', status: 'Upcoming' },
    // { id: 2, destination: 'Paris, France', dates: 'Oct 05 - Oct 12', status: 'Planning' },
];

const MOCK_DESTINATIONS = [
    {
        id: 1,
        name: 'Kyoto, Japan',
        tagline: 'Ancient temples & cherry blossoms',
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 2,
        name: 'Santorini, Greece',
        tagline: 'Sunsets, sea & white domes',
        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 3,
        name: 'Reykjavik, Iceland',
        tagline: 'Northern lights & geysers',
        image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 4,
        name: 'New York, USA',
        tagline: 'The city that never sleeps',
        image: 'https://images.unsplash.com/photo-1496442226666-01743644a5e2?auto=format&fit=crop&w=800&q=80'
    },
];

const Dashboard = ({ userEmail, onLogout, onPlanTrip, trips, onViewDetails, onEdit, onDelete }) => {
    const [activeTab, setActiveTab] = useState('upcoming'); // 'upcoming' | 'past'

    // Filter Trips
    const filteredTrips = trips.filter(trip => {
        const today = new Date().toISOString().split('T')[0];
        // If no endDate, assume upcoming. If endDate < today, it's past.
        const isPast = trip.endDate && trip.endDate < today;

        return activeTab === 'upcoming' ? !isPast : isPast;
    }).sort((a, b) => {
        // Sort by start date
        return activeTab === 'upcoming'
            ? new Date(a.startDate) - new Date(b.startDate) // Ascending for upcoming
            : new Date(b.startDate) - new Date(a.startDate); // Descending for past
    });

    // Extract name from email for greeting
    const userName = userEmail ? userEmail.split('@')[0] : 'Traveler';
    const formattedName = userName.charAt(0).toUpperCase() + userName.slice(1);

    return (
        <div className="min-h-screen w-full bg-slate-900 text-slate-100 font-sans selection:bg-sky-500/30">
            {/* ... Navbar ... */}

            <main className="max-w-7xl mx-auto px-6 py-8">
                {/* Welcome Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 fade-in">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                            Hello, {formattedName} 👋
                        </h1>
                        <p className="text-slate-400 mt-2">Ready to plan your next adventure?</p>
                    </div>
                    <Button
                        onClick={onPlanTrip}
                        className="!w-auto px-6 shadow-lg shadow-sky-500/20"
                    >
                        + Plan New Trip
                    </Button>
                </div>

                {/* Tabs & Trips */}
                <section className="mb-16 fade-in" style={{ animationDelay: '0.1s' }}>
                    <div className="flex flex-col sm:flex-row justify-between items-end mb-6 gap-4">
                        <div className="flex bg-slate-800/50 p-1 rounded-xl border border-white/5">
                            <button
                                onClick={() => setActiveTab('upcoming')}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'upcoming'
                                    ? 'bg-slate-700 text-white shadow-sm'
                                    : 'text-slate-400 hover:text-white'
                                    }`}
                            >
                                Upcoming
                            </button>
                            <button
                                onClick={() => setActiveTab('past')}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'past'
                                    ? 'bg-slate-700 text-white shadow-sm'
                                    : 'text-slate-400 hover:text-white'
                                    }`}
                            >
                                Past Trips
                            </button>
                        </div>
                    </div>

                    {filteredTrips.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredTrips.map(trip => (
                                <TripCard
                                    key={trip.id}
                                    trip={trip}
                                    onViewDetails={onViewDetails}
                                    onEdit={onEdit}
                                    onDelete={onDelete}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-slate-800/30 border border-white/5 rounded-2xl p-8 text-center sm:p-12">
                            <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                                </svg>
                            </div>
                            <h3 className="text-lg font-medium text-white mb-2">
                                {activeTab === 'upcoming' ? 'No upcoming trips' : 'No past trips'}
                            </h3>
                            <p className="text-slate-400 mb-6 max-w-sm mx-auto">
                                {activeTab === 'upcoming'
                                    ? "You don't have any future trips planned. Time to explore!"
                                    : "You haven't completed any trips yet. Your history will appear here."}
                            </p>
                            {activeTab === 'upcoming' && (
                                <Button
                                    onClick={onPlanTrip}
                                    variant="secondary"
                                    className="!w-auto mx-auto border-dashed"
                                >
                                    Create First Trip
                                </Button>
                            )}
                        </div>
                    )}
                </section>

                {/* Inspiration */}
                <section className="fade-in" style={{ animationDelay: '0.2s' }}>
                    <h2 className="text-xl font-semibold text-white mb-6">Popular Destinations</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {MOCK_DESTINATIONS.map(city => (
                            <DestinationCard key={city.id} destination={city} />
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Dashboard;
