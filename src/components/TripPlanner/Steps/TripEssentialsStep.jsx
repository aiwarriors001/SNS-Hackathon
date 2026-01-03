import React, { useRef } from 'react';
import Input from '../../UI/Input';

const TripEssentialsStep = ({ data, updateData }) => {
    const fileInputRef = useRef(null);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                updateData('coverImage', reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="fade-in space-y-6">
            <div>
                <h2 className="text-2xl font-bold mb-2">Trip Essentials</h2>
                <p className="text-slate-400">Let's start with the basics of your new adventure.</p>
            </div>

            {/* Trip Name */}
            <Input
                id="name"
                label="Trip Name"
                placeholder="e.g. Summer Vacation 2026"
                value={data.name || ''}
                onChange={(e) => updateData('name', e.target.value)}
            />

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
                <Input
                    id="startDate"
                    label="Start Date"
                    type="date"
                    value={data.startDate || ''}
                    onChange={(e) => updateData('startDate', e.target.value)}
                />
                <Input
                    id="endDate"
                    label="End Date"
                    type="date"
                    value={data.endDate || ''}
                    onChange={(e) => updateData('endDate', e.target.value)}
                />
            </div>

            {/* Description */}
            <div className="space-y-2">
                <label htmlFor="description" className="block text-sm font-medium text-slate-300">
                    Description (Optional)
                </label>
                <textarea
                    id="description"
                    rows="3"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all text-white placeholder-slate-500 resize-none"
                    placeholder="What's this trip about? e.g. Relaxing beach getaway with friends..."
                    value={data.description || ''}
                    onChange={(e) => updateData('description', e.target.value)}
                />
            </div>

            {/* Cover Image */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-300">
                    Cover Image
                </label>

                <div
                    onClick={() => fileInputRef.current?.click()}
                    className="relative w-full h-40 bg-slate-800 border-2 border-dashed border-slate-700 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-sky-500/50 hover:bg-slate-800/50 transition-all group overflow-hidden"
                >
                    {data.coverImage ? (
                        <>
                            <img
                                src={data.coverImage}
                                alt="Cover Preview"
                                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                            />
                            <div className="relative z-10 bg-black/50 px-3 py-1 rounded-full text-xs text-white backdrop-blur-sm">
                                Click to change
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="h-10 w-10 bg-slate-700/50 rounded-full flex items-center justify-center mb-2 group-hover:bg-sky-500/20 group-hover:text-sky-400 transition-colors">
                                <svg className="w-5 h-5 text-slate-400 group-hover:text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <span className="text-sm text-slate-400 group-hover:text-sky-300">Upload a cover image</span>
                        </>
                    )}
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={handleImageUpload}
                    />
                </div>
            </div>
        </div>
    );
};

export default TripEssentialsStep;
