import React from 'react';
import Input from '../../UI/Input';

const DateStep = ({ data, updateData }) => {
    return (
        <div className="fade-in">
            <h2 className="text-2xl font-bold mb-2">When are you going?</h2>
            <p className="text-slate-400 mb-6">Select your travel dates.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        </div>
    );
};

export default DateStep;
