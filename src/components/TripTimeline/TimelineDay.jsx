import React, { useState } from 'react';
import TimelineActivity from './TimelineActivity';

const TimelineDay = ({ date, dayNumber, activities, onDrop, onAddActivity, onUpdateActivity, onDeleteActivity, setDraggedItem }) => {
    const [isExpanded, setIsExpanded] = useState(true);
    const [isHovered, setIsHovered] = useState(false);
    const [quickAddText, setQuickAddText] = useState('');

    const formattedDate = new Date(date).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
    });

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsHovered(true);
    };

    const handleDragLeave = () => {
        setIsHovered(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsHovered(false);
        // The data transfer is handled via state in parent, but we can verify here if needed
        onDrop(date);
    };

    const handleQuickAdd = (e) => {
        e.preventDefault();
        if (quickAddText.trim()) {
            onAddActivity(date, quickAddText);
            setQuickAddText('');
        }
    };

    return (
        <div
            className={`
                bg-slate-900/50 rounded-xl border transition-all duration-300
                ${isHovered ? 'border-sky-500 bg-sky-500/5 ring-1 ring-sky-500/50' : 'border-white/5 hover:border-white/10'}
            `}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            {/* Header */}
            <div
                className="p-4 flex items-center justify-between cursor-pointer select-none"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center gap-4">
                    <div className="bg-slate-800 text-slate-300 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg border border-white/5">
                        {dayNumber}
                    </div>
                    <div>
                        <h3 className="font-semibold text-white">{formattedDate}</h3>
                        <p className="text-xs text-slate-500">{activities.length} activities</p>
                    </div>
                </div>
                <div className={`text-slate-500 transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                    ▼
                </div>
            </div>

            {/* Content Body */}
            {isExpanded && (
                <div className="px-4 pb-4 space-y-3">
                    {/* Activity List */}
                    <div className="space-y-2 min-h-[10px]">
                        {activities.map((activity, index) => (
                            <TimelineActivity
                                key={activity.id}
                                activity={activity}
                                date={date}
                                index={index}
                                setDraggedItem={setDraggedItem}
                                onDrop={onDrop}
                                onUpdate={onUpdateActivity}
                                onDelete={onDeleteActivity}
                            />
                        ))}
                    </div>

                    {/* Quick Add Input */}
                    <form onSubmit={handleQuickAdd} className="flex gap-2 opacity-60 hover:opacity-100 transition-opacity">
                        <input
                            type="text"
                            placeholder="+ Add activity..."
                            className="bg-transparent border-b border-white/10 w-full py-2 px-1 text-sm text-white focus:outline-none focus:border-sky-500 transition-colors"
                            value={quickAddText}
                            onChange={(e) => setQuickAddText(e.target.value)}
                        />
                    </form>
                </div>
            )}
        </div>
    );
};

export default TimelineDay;
