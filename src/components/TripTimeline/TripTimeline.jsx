import React, { useState, useMemo, useEffect } from 'react';
import Button from '../UI/Button';
import TimelineDay from './TimelineDay';

const TripTimeline = ({ trip, onUpdateTrip }) => {
    // Generate dates between start and end
    const tripDates = useMemo(() => {
        if (!trip.startDate || !trip.endDate) return [];
        const dates = [];
        let currentDate = new Date(trip.startDate);
        const end = new Date(trip.endDate);

        while (currentDate <= end) {
            dates.push(new Date(currentDate).toISOString().split('T')[0]);
            currentDate.setDate(currentDate.getDate() + 1);
        }
        return dates;
    }, [trip.startDate, trip.endDate]);

    // Ensure itinerary object exists
    const itinerary = useMemo(() => {
        return trip.itinerary || {};
    }, [trip.itinerary]);

    // State for drag and drop
    const [draggedItem, setDraggedItem] = useState(null);

    const handleDrop = (date, activityId, targetIndex) => {
        if (!draggedItem) return;

        const newItinerary = { ...itinerary };

        // Remove from old date
        const sourceDate = draggedItem.date;
        const sourceList = newItinerary[sourceDate] || [];
        const itemToMove = sourceList.find(i => i.id === draggedItem.id);

        if (!itemToMove) return;

        // Filter out from source
        newItinerary[sourceDate] = sourceList.filter(i => i.id !== draggedItem.id);

        // Add to new date
        const targetList = [...(newItinerary[date] || [])];

        if (targetIndex !== undefined && targetIndex !== null) {
            targetList.splice(targetIndex, 0, itemToMove);
        } else {
            targetList.push(itemToMove);
        }

        newItinerary[date] = targetList;

        onUpdateTrip({
            ...trip,
            itinerary: newItinerary
        });
        setDraggedItem(null);
    };

    const handleAddActivity = (date, text) => {
        if (!text.trim()) return;
        const newItinerary = { ...itinerary };
        const dayActivities = newItinerary[date] || [];

        const newActivity = {
            id: Date.now(),
            title: text,
            type: 'activity', // could be 'food', 'travel' etc
            time: '09:00',
            notes: ''
        };

        newItinerary[date] = [...dayActivities, newActivity];

        onUpdateTrip({
            ...trip,
            itinerary: newItinerary
        });
    };

    const handleUpdateActivity = (date, activityId, updates) => {
        const newItinerary = { ...itinerary };
        const dayActivities = newItinerary[date] || [];

        newItinerary[date] = dayActivities.map(act =>
            act.id === activityId ? { ...act, ...updates } : act
        );

        onUpdateTrip({
            ...trip,
            itinerary: newItinerary
        });
    }

    const handleDeleteActivity = (date, activityId) => {
        const newItinerary = { ...itinerary };
        const dayActivities = newItinerary[date] || [];

        newItinerary[date] = dayActivities.filter(act => act.id !== activityId);

        onUpdateTrip({
            ...trip,
            itinerary: newItinerary
        });
    };

    return (
        <div className="space-y-6 animate-fade-in-up pb-20">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white">Trip Timeline</h2>
                    <p className="text-slate-400 text-sm">Drag and drop to rearrange your plans.</p>
                </div>
            </div>

            <div className="space-y-4">
                {tripDates.length > 0 ? (
                    tripDates.map((date, index) => (
                        <TimelineDay
                            key={date}
                            date={date}
                            dayNumber={index + 1}
                            activities={itinerary[date] || []}
                            onDrop={handleDrop}
                            onAddActivity={handleAddActivity}
                            onUpdateActivity={handleUpdateActivity}
                            onDeleteActivity={handleDeleteActivity}
                            setDraggedItem={setDraggedItem}
                        />
                    ))
                ) : (
                    <div className="text-center py-12 bg-slate-900/50 rounded-2xl border border-white/5">
                        <p className="text-slate-400">Please set start and end dates for your trip to see the timeline.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TripTimeline;
