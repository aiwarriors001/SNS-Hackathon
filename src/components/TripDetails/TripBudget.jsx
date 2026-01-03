import React, { useState, useMemo } from 'react';
import Button from '../UI/Button';

const CATEGORIES = [
    { id: 'transport', label: 'Transport', color: '#3b82f6' }, // Blue
    { id: 'accommodation', label: 'Accommodation', color: '#8b5cf6' }, // Purple
    { id: 'food', label: 'Food & Dining', color: '#10b981' }, // Emerald
    { id: 'activities', label: 'Activities', color: '#f59e0b' }, // Amber
    { id: 'shopping', label: 'Shopping', color: '#ec4899' }, // Pink
    { id: 'other', label: 'Other', color: '#64748b' }, // Slate
];

const TripBudget = ({ trip, onUpdateTrip }) => {
    const [isEditingBudget, setIsEditingBudget] = useState(false);
    const [newBudget, setNewBudget] = useState(trip.budget || 0);

    // Expense Form State
    const [expenseForm, setExpenseForm] = useState({
        description: '',
        amount: '',
        category: 'food',
        date: new Date().toISOString().split('T')[0]
    });

    // Calculations
    const expenses = trip.expenses || [];
    const totalSpent = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);
    const budget = Number(trip.budget) || 0;
    const remaining = budget - totalSpent;
    const progressPercentage = budget > 0 ? Math.min((totalSpent / budget) * 100, 100) : 0;
    const isOverBudget = remaining < 0;

    // Category Breakdown for Chart
    const categoryBreakdown = useMemo(() => {
        const breakdown = CATEGORIES.map(cat => {
            const total = expenses
                .filter(e => e.category === cat.id)
                .reduce((sum, e) => sum + Number(e.amount), 0);
            return { ...cat, total };
        }).filter(cat => cat.total > 0);

        const total = breakdown.reduce((sum, cat) => sum + cat.total, 0);
        return breakdown.map(cat => ({
            ...cat,
            percentage: total > 0 ? (cat.total / total) * 100 : 0
        }));
    }, [expenses]);

    // Handlers
    const handleSaveBudget = () => {
        onUpdateTrip({
            ...trip,
            budget: Number(newBudget)
        });
        setIsEditingBudget(false);
    };

    const handleAddExpense = (e) => {
        e.preventDefault();
        if (!expenseForm.description || !expenseForm.amount) return;

        const newExpense = {
            id: Date.now(),
            ...expenseForm,
            amount: Number(expenseForm.amount)
        };

        const updatedExpenses = [...expenses, newExpense];
        onUpdateTrip({
            ...trip,
            expenses: updatedExpenses
        });

        // Reset form
        setExpenseForm({
            description: '',
            amount: '',
            category: 'food',
            date: new Date().toISOString().split('T')[0]
        });
    };

    const handleDeleteExpense = (id) => {
        if (!window.confirm('Delete this expense?')) return;
        const updatedExpenses = expenses.filter(e => e.id !== id);
        onUpdateTrip({
            ...trip,
            expenses: updatedExpenses
        });
    };

    // SVG Pie Chart Generator
    const renderPieChart = () => {
        if (categoryBreakdown.length === 0) return null;

        let cumulativePercent = 0;

        const getCoordinatesForPercent = (percent) => {
            const x = Math.cos(2 * Math.PI * percent);
            const y = Math.sin(2 * Math.PI * percent);
            return [x, y];
        };

        return (
            <svg viewBox="-1 -1 2 2" className="w-full h-full transform -rotate-90">
                {categoryBreakdown.map((cat, i) => {
                    const startPercent = cumulativePercent;
                    const endPercent = cumulativePercent + (cat.percentage / 100);
                    cumulativePercent = endPercent;

                    const [startX, startY] = getCoordinatesForPercent(startPercent);
                    const [endX, endY] = getCoordinatesForPercent(endPercent);

                    // If 100%, draw a full circle
                    if (cat.percentage === 100) {
                        return <circle key={cat.id} cx="0" cy="0" r="1" fill={cat.color} />;
                    }

                    const largeArcFlag = cat.percentage > 50 ? 1 : 0;
                    const pathData = `M 0 0 L ${startX} ${startY} A 1 1 0 ${largeArcFlag} 1 ${endX} ${endY} Z`;

                    return (
                        <path
                            key={cat.id}
                            d={pathData}
                            fill={cat.color}
                            className="hover:opacity-90 transition-opacity cursor-pointer"
                        >
                            <title>{`${cat.label}: $${cat.total} (${Math.round(cat.percentage)}%)`}</title>
                        </path>
                    );
                })}
            </svg>
        );
    };

    return (
        <div className="space-y-8 animate-fade-in-up">
            {/* Header / Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Total Budget Card */}
                <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5 relative group">
                    <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Total Budget</p>
                    {isEditingBudget ? (
                        <div className="flex gap-2">
                            <input
                                type="number"
                                value={newBudget}
                                onChange={(e) => setNewBudget(e.target.value)}
                                className="bg-slate-800 border border-white/10 rounded px-2 py-1 w-full text-white"
                                autoFocus
                            />
                            <button onClick={handleSaveBudget} className="text-sky-400 text-sm">Save</button>
                        </div>
                    ) : (
                        <div className="flex items-baseline gap-2">
                            <h2 className="text-3xl font-bold text-white">${budget.toLocaleString()}</h2>
                            <button
                                onClick={() => setIsEditingBudget(true)}
                                className="text-slate-500 hover:text-white transition-colors text-sm opacity-0 group-hover:opacity-100"
                            >
                                (Edit)
                            </button>
                        </div>
                    )}
                </div>

                {/* Spent Card */}
                <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5">
                    <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Total Spent</p>
                    <h2 className="text-3xl font-bold text-white">${totalSpent.toLocaleString()}</h2>
                </div>

                {/* Remaining Card */}
                <div className={`bg-slate-900/50 p-6 rounded-2xl border border-white/5 ${isOverBudget ? 'border-red-500/30 bg-red-500/5' : ''}`}>
                    <p className={`${isOverBudget ? 'text-red-400' : 'text-slate-400'} text-sm font-medium uppercase tracking-wider mb-2`}>
                        {isOverBudget ? 'Over Budget' : 'Remaining'}
                    </p>
                    <h2 className={`text-3xl font-bold ${isOverBudget ? 'text-red-400' : 'text-emerald-400'}`}>
                        ${Math.abs(remaining).toLocaleString()}
                    </h2>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="bg-slate-900/50 p-1 rounded-full border border-white/5 h-4 overflow-hidden relative">
                <div
                    className={`h-full rounded-full transition-all duration-700 ${isOverBudget ? 'bg-red-500' : 'bg-gradient-to-r from-sky-500 to-purple-500'}`}
                    style={{ width: `${progressPercentage}%` }}
                ></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column: Chart & Breakdown */}
                <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5">
                    <h3 className="text-lg font-semibold text-white mb-6">Cost Breakdown</h3>

                    {categoryBreakdown.length > 0 ? (
                        <div className="flex flex-col sm:flex-row items-center gap-8">
                            {/* Pie Chart */}
                            <div className="w-48 h-48 flex-shrink-0 relative">
                                {renderPieChart()}
                                {/* Center Hole for Donut Chart effect */}
                                <div className="absolute inset-0 m-auto w-32 h-32 bg-slate-900 rounded-full flex items-center justify-center border border-white/5">
                                    <span className="text-slate-400 text-xs font-mono">EXPENSES</span>
                                </div>
                            </div>

                            {/* Legend */}
                            <div className="flex-1 w-full space-y-3">
                                {categoryBreakdown.map(cat => (
                                    <div key={cat.id} className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-2">
                                            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }}></span>
                                            <span className="text-slate-300">{cat.label}</span>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-white font-medium block">${cat.total.toLocaleString()}</span>
                                            <span className="text-slate-500 text-xs">{Math.round(cat.percentage)}%</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-12 text-slate-500">
                            <p>No expenses added yet.</p>
                            <p className="text-sm mt-1">Add items to see the breakdown.</p>
                        </div>
                    )}
                </div>

                {/* Right Column: Add Expense & List */}
                <div className="space-y-6">
                    {/* Add Expense Form */}
                    <form onSubmit={handleAddExpense} className="bg-slate-900/50 p-6 rounded-2xl border border-white/5">
                        <h3 className="text-lg font-semibold text-white mb-4">Add Expense</h3>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-xs text-slate-400 mb-1">Description</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g., Flight tickets"
                                    className="w-full bg-slate-800 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-sky-500 transition-colors"
                                    value={expenseForm.description}
                                    onChange={e => setExpenseForm({ ...expenseForm, description: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs text-slate-400 mb-1">Amount ($)</label>
                                <input
                                    type="number"
                                    required
                                    min="0"
                                    placeholder="0.00"
                                    className="w-full bg-slate-800 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-sky-500 transition-colors"
                                    value={expenseForm.amount}
                                    onChange={e => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-xs text-slate-400 mb-1">Category</label>
                                <select
                                    className="w-full bg-slate-800 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-sky-500 transition-colors"
                                    value={expenseForm.category}
                                    onChange={e => setExpenseForm({ ...expenseForm, category: e.target.value })}
                                >
                                    {CATEGORIES.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.label}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs text-slate-400 mb-1">Date</label>
                                <input
                                    type="date"
                                    required
                                    className="w-full bg-slate-800 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-sky-500 transition-colors"
                                    value={expenseForm.date}
                                    onChange={e => setExpenseForm({ ...expenseForm, date: e.target.value })}
                                />
                            </div>
                        </div>
                        <Button type="submit" variant="primary" className="w-full">
                            + Add Expense
                        </Button>
                    </form>

                    {/* Recent Expenses List */}
                    <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5 max-h-[400px] overflow-y-auto custom-scrollbar">
                        <h3 className="text-lg font-semibold text-white mb-4">Recent Expenses</h3>
                        {expenses.length > 0 ? (
                            <div className="space-y-3">
                                {[...expenses].reverse().map((expense) => {
                                    const category = CATEGORIES.find(c => c.id === expense.category);
                                    return (
                                        <div key={expense.id} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg border border-white/5 hover:border-white/10 transition-colors group">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg bg-slate-700/50" style={{ color: category?.color }}>
                                                    {expense.category === 'transport' && '✈️'}
                                                    {expense.category === 'accommodation' && '🏨'}
                                                    {expense.category === 'food' && '🍔'}
                                                    {expense.category === 'activities' && '🎟️'}
                                                    {expense.category === 'shopping' && '🛍️'}
                                                    {expense.category === 'other' && '📝'}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-white">{expense.description}</p>
                                                    <p className="text-xs text-slate-400">{new Date(expense.date).toLocaleDateString()} • {category?.label}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className="font-bold text-white">${Number(expense.amount).toLocaleString()}</span>
                                                <button
                                                    onClick={() => handleDeleteExpense(expense.id)}
                                                    className="text-slate-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                                                    title="Delete"
                                                >
                                                    🗑️
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="text-slate-500 text-center py-4">No expenses recorded.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TripBudget;
