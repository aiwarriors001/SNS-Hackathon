import React from 'react';

const DestinationCard = ({ destination }) => {
    return (
        <div className="relative group cursor-pointer overflow-hidden rounded-xl aspect-[4/5]">
            {/* Background Image */}
            <img
                src={destination.image}
                alt={destination.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-70 transition-opacity" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 p-5 w-full transform transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
                <h3 className="text-xl font-bold text-white mb-1">
                    {destination.name}
                </h3>
                <p className="text-sm text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {destination.tagline}
                </p>
            </div>
        </div>
    );
};

export default DestinationCard;
