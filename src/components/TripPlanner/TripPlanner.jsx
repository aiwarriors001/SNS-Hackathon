import React, { useState } from 'react';
import Button from '../UI/Button';
import TripEssentialsStep from './Steps/TripEssentialsStep';
import DestinationStep from './Steps/DestinationStep';
import PreferencesStep from './Steps/PreferencesStep';
import ReviewStep from './Steps/ReviewStep';

const TripPlanner = ({ onCancel, onSave, initialData }) => {
    const [step, setStep] = useState(1);
    const [tripData, setTripData] = useState({
        name: '',
        description: '',
        coverImage: '',
        destination: '',
        startDate: '',
        endDate: '',
        preferences: [],
        ...(initialData || {})
    });
    const [isSaving, setIsSaving] = useState(false);

    const updateData = (field, value) => {
        setTripData(prev => ({ ...prev, [field]: value }));
    };

    const handleNext = () => {
        // Validation
        if (step === 1) {
            if (!tripData.name) return; // Name is required
            if (!tripData.startDate || !tripData.endDate) return; // Dates required
        }
        if (step === 2 && !tripData.destination) return;

        setStep(prev => prev + 1);
    };

    const handleBack = () => {
        setStep(prev => prev - 1);
    };

    const handleSave = () => {
        setIsSaving(true);
        // Simulate API save
        setTimeout(() => {
            setIsSaving(false);
            onSave(tripData);
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl">
                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex justify-between text-xs font-medium text-slate-500 mb-2 uppercase tracking-wide">
                        <span>Basics</span>
                        <span>Destination</span>
                        <span>Style</span>
                        <span>Review</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-sky-500 transition-all duration-300 ease-out"
                            style={{ width: `${(step / 4) * 100}%` }}
                        ></div>
                    </div>
                </div>

                {/* Card Content */}
                <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl min-h-[500px] flex flex-col justify-between">
                    <div>
                        {step === 1 && <TripEssentialsStep data={tripData} updateData={updateData} />}
                        {step === 2 && <DestinationStep data={tripData} updateData={updateData} />}
                        {step === 3 && <PreferencesStep data={tripData} updateData={updateData} />}
                        {step === 4 && <ReviewStep data={tripData} />}
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex justify-between items-center mt-8 pt-6 border-t border-white/5">
                        <Button
                            variant="text"
                            onClick={step === 1 ? onCancel : handleBack}
                            className="!w-auto"
                        >
                            {step === 1 ? 'Cancel' : 'Back'}
                        </Button>

                        {step < 4 ? (
                            <Button
                                onClick={handleNext}
                                disabled={
                                    (step === 1 && (!tripData.name || !tripData.startDate || !tripData.endDate)) ||
                                    (step === 2 && !tripData.destination)
                                }
                                className="!w-auto px-8"
                            >
                                Next
                            </Button>
                        ) : (
                            <Button
                                onClick={handleSave}
                                disabled={isSaving}
                                className="!w-auto px-8"
                            >
                                {isSaving ? 'Saving...' : (initialData ? 'Save Changes' : 'Create Trip')}
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TripPlanner;
