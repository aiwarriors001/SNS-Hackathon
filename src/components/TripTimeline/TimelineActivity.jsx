import React, { useState, useRef } from 'react';

const TimelineActivity = ({ activity, date, index, setDraggedItem, onDrop, onUpdate, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editedTitle, setEditedTitle] = useState(activity.title);
    const [editedTime, setEditedTime] = useState(activity.time || '');

    // Drag Handlers
    const handleDragStart = (e) => {
        e.dataTransfer.effectAllowed = 'move';
        // Set the dragged item data in the parent state
        setDraggedItem({ ...activity, date, index });
        // Optional: Add ghost image styling
        e.target.style.opacity = '0.5';
    };

    const handleDragEnd = (e) => {
        e.target.style.opacity = '1';
        setDraggedItem(null);
    };

    const handleDragOver = (e) => {
        e.preventDefault(); // Necessary to allow dropping
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation(); // Stop bubbling to day container
        onDrop(date, activity.id, index); // Drop onto this specific activity (reordering)
    };

    // Edit Handlers
    const handleSave = () => {
        if (editedTitle.trim() !== activity.title || editedTime !== activity.time) {
            onUpdate(date, activity.id, {
                title: editedTitle,
                time: editedTime
            });
        }
        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleSave();
        if (e.key === 'Escape') {
            setEditedTitle(activity.title);
            setIsEditing(false);
        }
    };

    return (
        <div
            draggable
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="flex items-center gap-3 p-3 bg-slate-800 rounded-lg border border-white/5 hover:border-white/20 cursor-move group transition-all"
        >
            {/* Grab Handle */}
            <div className="text-slate-600 cursor-grab px-1">⋮⋮</div>

            {/* Time Input/Display */}
            <div className="w-20 flex-shrink-0">
                {isEditing ? (
                    <input
                        type="time"
                        value={editedTime}
                        onChange={(e) => setEditedTime(e.target.value)}
                        className="bg-slate-900 border border-white/10 rounded px-1 py-1 text-xs text-white w-full focus:outline-none focus:border-sky-500"
                        onBlur={handleSave}
                        onKeyDown={handleKeyDown}
                        autoFocus // Focus here first maybe?
                    />
                ) : (
                    <span
                        className="text-xs font-mono text-slate-400 hover:text-sky-400 cursor-pointer block"
                        onClick={() => setIsEditing(true)}
                    >
                        {activity.time || '--:--'}
                    </span>
                )}
            </div>

            {/* Title Input/Display */}
            <div className="flex-1 min-w-0">
                {isEditing ? (
                    <input
                        type="text"
                        value={editedTitle}
                        onChange={(e) => setEditedTitle(e.target.value)}
                        className="bg-slate-900 border border-white/10 rounded px-2 py-1 text-sm text-white w-full focus:outline-none focus:border-sky-500"
                        onBlur={handleSave}
                        onKeyDown={handleKeyDown}
                    />
                ) : (
                    <span
                        className="text-sm text-white font-medium hover:text-sky-400 cursor-text truncate block"
                        onClick={() => setIsEditing(true)}
                    >
                        {activity.title}
                    </span>
                )}
            </div>

            {/* Actions */}
            <button
                onClick={() => onDelete(date, activity.id)}
                className="text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                title="Delete Activity"
            >
                ✕
            </button>
        </div>
    );
};

export default TimelineActivity;
