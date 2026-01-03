import React, { useState } from 'react';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import ForgotPasswordForm from './ForgotPasswordForm';
import Dashboard from './Dashboard/Dashboard';
import TripPlanner from './TripPlanner/TripPlanner';
import TripDetails from './TripDetails/TripDetails';

const AuthPage = () => {
    const [view, setView] = useState('login'); // login | signup | forgot
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userEmail, setUserEmail] = useState('');
    const [activeTrip, setActiveTrip] = useState(null);
    const [trips, setTrips] = useState(() => {
        try {
            const saved = localStorage.getItem('trips');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const addTrip = (newTrip) => {
        let updatedTrips;

        if (newTrip.id) {
            // Updating existing trip
            updatedTrips = trips.map(t => t.id === newTrip.id ? {
                ...newTrip,
                status: t.status, // Preserve status (active/upcoming)
                dates: `${newTrip.startDate || ''} - ${newTrip.endDate || ''}`
            } : t);
        } else {
            // Creating new trip
            const tripToAdd = {
                ...newTrip,
                id: Date.now(),
                userId: userEmail,
                status: 'Upcoming' // Default status
            };
            updatedTrips = [...trips, tripToAdd];
        }

        setTrips(updatedTrips);
        localStorage.setItem('trips', JSON.stringify(updatedTrips));
        setView('dashboard');
        setActiveTrip(null);
    };

    const deleteTrip = (tripId) => {
        const updatedTrips = trips.filter(t => t.id !== tripId);
        setTrips(updatedTrips);
        localStorage.setItem('trips', JSON.stringify(updatedTrips));
    };

    const handleLogin = (email) => {
        setUserEmail(email);
        setIsAuthenticated(true);
    };

    const handleSignup = (email) => {
        setUserEmail(email);
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setUserEmail('');
        setView('login');
    };

    if (isAuthenticated) {
        if (view === 'planner') {
            return (
                <TripPlanner
                    initialData={activeTrip}
                    onCancel={() => {
                        setActiveTrip(null);
                        setView('dashboard');
                    }}
                    onSave={addTrip}
                />
            );
        }

        if (view === 'details') {
            return (
                <TripDetails
                    trip={activeTrip}
                    onBack={() => {
                        setActiveTrip(null);
                        setView('dashboard');
                    }}
                    onEdit={(trip) => {
                        setActiveTrip(trip);
                        setView('planner');
                    }}
                    onUpdateTrip={addTrip}
                />
            );
        }

        return (
            <Dashboard
                userEmail={userEmail}
                onLogout={handleLogout}
                onPlanTrip={() => {
                    setActiveTrip(null);
                    setView('planner');
                }}
                trips={trips}
                onViewDetails={(trip) => {
                    console.log('View Details clicked for:', trip);
                    setActiveTrip(trip);
                    setView('details');
                }}
                onEdit={(trip) => {
                    console.log('Edit clicked for:', trip);
                    setActiveTrip(trip);
                    setView('planner');
                }}
                onDelete={deleteTrip}
            />
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Glassmorphism Card */}
                <div className="
            relative
            backdrop-blur-xl 
            bg-slate-900/40 
            border border-white/10 
            shadow-[0_0_40px_rgba(0,0,0,0.3)] 
            rounded-2xl 
            p-8 md:p-10
            overflow-hidden
          ">
                    {/* Glow Effects */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-sky-500 to-transparent opacity-50"></div>
                    <div className="absolute -top-[100px] -right-[100px] w-48 h-48 bg-sky-500/20 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="absolute -bottom-[100px] -left-[100px] w-48 h-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>

                    {view === 'login' && (
                        <LoginForm onSwitch={setView} onLogin={handleLogin} />
                    )}
                    {view === 'signup' && (
                        <SignupForm onSwitch={setView} />
                    )}
                    {view === 'forgot' && (
                        <ForgotPasswordForm onSwitch={setView} />
                    )}
                </div>

                {/* Footer Branding */}
                <div className="text-center mt-8 text-slate-500 text-sm font-medium tracking-wide">
                    TRAVEL PLANNER APP
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
