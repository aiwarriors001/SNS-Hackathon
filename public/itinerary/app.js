/**
 * Main Application Logic for Itinerary Builder
 * Handles state management, CRUD operations, and core business logic
 */

// ============================================================================
// Application State
// ============================================================================

const AppState = {
    currentTrip: null,
    cities: [],
    activities: [],
    ui: {
        expandedCities: new Set(),
        selectedCity: null,
        isTimelineVisible: true,
        validationErrors: new Map(),
        isSaving: false,
        lastSaved: null
    },
    history: {
        past: [],
        future: [],
        maxSize: 20
    }
};

// ============================================================================
// State Management
// ============================================================================

/**
 * Get current state snapshot
 * @returns {Object} State snapshot
 */
function getStateSnapshot() {
    return {
        trip: deepClone(AppState.currentTrip),
        cities: deepClone(AppState.cities),
        activities: deepClone(AppState.activities)
    };
}

/**
 * Save state to history for undo/redo
 */
function saveStateToHistory() {
    const snapshot = getStateSnapshot();
    AppState.history.past.push(snapshot);

    // Limit history size
    if (AppState.history.past.length > AppState.history.maxSize) {
        AppState.history.past.shift();
    }

    // Clear future history when new action is taken
    AppState.history.future = [];
}

/**
 * Undo last action
 */
function undo() {
    if (AppState.history.past.length === 0) return;

    // Save current state to future
    const currentState = getStateSnapshot();
    AppState.history.future.push(currentState);

    // Restore previous state
    const previousState = AppState.history.past.pop();
    AppState.currentTrip = previousState.trip;
    AppState.cities = previousState.cities;
    AppState.activities = previousState.activities;

    // Save to storage and re-render
    saveAllToStorage();
    renderApp();

    showNotification('Undo successful', 'success');
}

/**
 * Redo last undone action
 */
function redo() {
    if (AppState.history.future.length === 0) return;

    // Save current state to past
    const currentState = getStateSnapshot();
    AppState.history.past.push(currentState);

    // Restore future state
    const futureState = AppState.history.future.pop();
    AppState.currentTrip = futureState.trip;
    AppState.cities = futureState.cities;
    AppState.activities = futureState.activities;

    // Save to storage and re-render
    saveAllToStorage();
    renderApp();

    showNotification('Redo successful', 'success');
}

// ============================================================================
// Initialization
// ============================================================================

/**
 * Initialize application
 */
/**
 * Initialize application
 */
function initApp() {
    console.log('Initializing Itinerary Builder...');

    // 1. Get Trip ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const tripId = urlParams.get('tripId');

    // 2. Initialize Storage Namespace
    if (tripId) {
        initStorage(tripId);
    }

    // 3. Load data
    loadAllFromStorage();

    // 4. Sync/Hydrate if needed
    // If we have a tripId but no local data for it, try to get basic info from parent app's storage
    if (tripId && !AppState.currentTrip) {
        try {
            const mainTrips = JSON.parse(localStorage.getItem('trips') || '[]');
            const parentTrip = mainTrips.find(t => String(t.id) === String(tripId));

            if (parentTrip) {
                console.log('Hydrating from main dashboard data...', parentTrip);
                AppState.currentTrip = {
                    id: tripId,
                    name: parentTrip.name || parentTrip.destination || 'New Trip',
                    startDate: parentTrip.startDate || formatDate(new Date()),
                    endDate: parentTrip.endDate || formatDate(new Date()),
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                };
                saveAllToStorage();
            } else {
                console.warn('Trip ID found in URL but not in main dashboard data.');
            }
        } catch (e) {
            console.error('Error syncing with main dashboard:', e);
        }
    }

    // If still no trip exists (standalone mode or sync failed), create default
    if (!AppState.currentTrip) {
        createDefaultTrip();
    }

    // Setup event listeners
    setupEventListeners();

    // Initial render
    renderApp();

    console.log('App initialized successfully');
}

/**
 * Create default trip
 */
function createDefaultTrip() {
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);

    AppState.currentTrip = {
        id: generateUUID(),
        name: 'My Trip',
        startDate: formatDate(today),
        endDate: formatDate(nextWeek),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    saveAllToStorage();
}

// ============================================================================
// Storage Operations
// ============================================================================

/**
 * Save all data to localStorage
 */
function saveAllToStorage() {
    saveToStorage(STORAGE_KEYS.TRIP, AppState.currentTrip);
    saveToStorage(STORAGE_KEYS.CITIES, AppState.cities);
    saveToStorage(STORAGE_KEYS.ACTIVITIES, AppState.activities);

    // Update last saved timestamp
    AppState.ui.lastSaved = new Date();
}

/**
 * Load all data from localStorage
 */
function loadAllFromStorage() {
    AppState.currentTrip = loadFromStorage(STORAGE_KEYS.TRIP);
    AppState.cities = loadFromStorage(STORAGE_KEYS.CITIES) || [];
    AppState.activities = loadFromStorage(STORAGE_KEYS.ACTIVITIES) || [];

    // Fix city order if needed
    if (!validateCityOrder(AppState.cities)) {
        AppState.cities = fixCityOrder(AppState.cities);
    }
}

/**
 * Autosave with debounce
 */
const autosave = debounce(() => {
    AppState.ui.isSaving = true;
    updateSaveIndicator();

    saveAllToStorage();

    setTimeout(() => {
        AppState.ui.isSaving = false;
        updateSaveIndicator();
    }, 300);
}, 500);

// ============================================================================
// Trip Operations
// ============================================================================

/**
 * Update trip
 * @param {Object} updates - Trip updates
 */
function updateTrip(updates) {
    saveStateToHistory();

    AppState.currentTrip = {
        ...AppState.currentTrip,
        ...updates,
        updatedAt: new Date().toISOString()
    };

    autosave();
    renderApp();
}

/**
 * Get trip
 * @returns {Object} Current trip
 */
function getTrip() {
    return AppState.currentTrip;
}

// ============================================================================
// City Operations
// ============================================================================

/**
 * Add city
 * @param {Object} cityData - City data
 * @returns {Object} Created city
 */
function addCity(cityData) {
    saveStateToHistory();

    const city = {
        id: generateUUID(),
        tripId: AppState.currentTrip.id,
        name: cityData.name,
        startDate: cityData.startDate,
        endDate: cityData.endDate,
        order: AppState.cities.length,
        isExpanded: true,
        createdAt: new Date().toISOString()
    };

    AppState.cities.push(city);
    AppState.ui.expandedCities.add(city.id);

    autosave();
    renderApp();

    return city;
}

/**
 * Update city
 * @param {string} cityId - City ID
 * @param {Object} updates - City updates
 */
function updateCity(cityId, updates) {
    saveStateToHistory();

    const cityIndex = AppState.cities.findIndex(c => c.id === cityId);
    if (cityIndex === -1) return;

    AppState.cities[cityIndex] = {
        ...AppState.cities[cityIndex],
        ...updates,
        updatedAt: new Date().toISOString()
    };

    autosave();
    renderApp();
}

/**
 * Delete city
 * @param {string} cityId - City ID
 */
function deleteCity(cityId) {
    if (!confirm('Delete this city? All activities will also be deleted.')) {
        return;
    }

    saveStateToHistory();

    // Remove city
    AppState.cities = AppState.cities.filter(c => c.id !== cityId);

    // Remove all activities for this city
    AppState.activities = AppState.activities.filter(a => a.cityId !== cityId);

    // Fix order
    AppState.cities = fixCityOrder(AppState.cities);

    // Remove from expanded set
    AppState.ui.expandedCities.delete(cityId);

    autosave();
    renderApp();

    showNotification('City deleted', 'success');
}

/**
 * Reorder cities
 * @param {string} cityId - City ID to move
 * @param {number} newOrder - New order index
 */
function reorderCity(cityId, newOrder) {
    saveStateToHistory();

    const city = AppState.cities.find(c => c.id === cityId);
    if (!city) return;

    const oldOrder = city.order;

    // Remove city from array
    AppState.cities = AppState.cities.filter(c => c.id !== cityId);

    // Insert at new position
    AppState.cities.splice(newOrder, 0, city);

    // Fix all order values
    AppState.cities = fixCityOrder(AppState.cities);

    autosave();
    renderApp();
}

/**
 * Get cities
 * @returns {Object[]} Array of cities
 */
function getCities() {
    return [...AppState.cities].sort((a, b) => a.order - b.order);
}

/**
 * Get city by ID
 * @param {string} cityId - City ID
 * @returns {Object|null} City or null
 */
function getCityById(cityId) {
    return AppState.cities.find(c => c.id === cityId) || null;
}

/**
 * Toggle city expansion
 * @param {string} cityId - City ID
 */
function toggleCityExpansion(cityId) {
    if (AppState.ui.expandedCities.has(cityId)) {
        AppState.ui.expandedCities.delete(cityId);
    } else {
        AppState.ui.expandedCities.add(cityId);
    }

    renderApp();
}

// ============================================================================
// Activity Operations
// ============================================================================

/**
 * Add activity
 * @param {string} cityId - Parent city ID
 * @param {Object} activityData - Activity data
 * @returns {Object} Created activity
 */
function addActivity(cityId, activityData) {
    saveStateToHistory();

    const city = getCityById(cityId);
    if (!city) return null;

    const cityActivities = AppState.activities.filter(a => a.cityId === cityId);

    const activity = {
        id: generateUUID(),
        cityId: cityId,
        tripId: AppState.currentTrip.id,
        name: activityData.name,
        date: activityData.date || null,
        time: activityData.time || null,
        notes: activityData.notes || null,
        order: cityActivities.length,
        createdAt: new Date().toISOString()
    };

    AppState.activities.push(activity);

    autosave();
    renderApp();

    return activity;
}

/**
 * Update activity
 * @param {string} activityId - Activity ID
 * @param {Object} updates - Activity updates
 */
function updateActivity(activityId, updates) {
    saveStateToHistory();

    const activityIndex = AppState.activities.findIndex(a => a.id === activityId);
    if (activityIndex === -1) return;

    AppState.activities[activityIndex] = {
        ...AppState.activities[activityIndex],
        ...updates,
        updatedAt: new Date().toISOString()
    };

    autosave();
    renderApp();
}

/**
 * Delete activity
 * @param {string} activityId - Activity ID
 */
function deleteActivity(activityId) {
    saveStateToHistory();

    AppState.activities = AppState.activities.filter(a => a.id !== activityId);

    autosave();
    renderApp();

    showNotification('Activity deleted', 'success');
}

/**
 * Get activities for city
 * @param {string} cityId - City ID
 * @returns {Object[]} Array of activities
 */
function getActivitiesForCity(cityId) {
    return AppState.activities
        .filter(a => a.cityId === cityId)
        .sort((a, b) => a.order - b.order);
}

// ============================================================================
// UI State Management
// ============================================================================

/**
 * Show notification
 * @param {string} message - Notification message
 * @param {string} type - Notification type (success, error, warning, info)
 */
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    if (!notification) return;

    notification.textContent = message;
    notification.className = `notification notification-${type} show`;

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

/**
 * Update save indicator
 */
function updateSaveIndicator() {
    const indicator = document.getElementById('save-indicator');
    if (!indicator) return;

    if (AppState.ui.isSaving) {
        indicator.textContent = 'Saving...';
        indicator.className = 'save-indicator saving';
    } else if (AppState.ui.lastSaved) {
        indicator.textContent = 'All changes saved';
        indicator.className = 'save-indicator saved';
    }
}

// ============================================================================
// Event Listeners
// ============================================================================

/**
 * Setup global event listeners
 */
function setupEventListeners() {
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl+Z for undo
        if (e.ctrlKey && e.key === 'z' && !e.shiftKey) {
            e.preventDefault();
            undo();
        }

        // Ctrl+Y or Ctrl+Shift+Z for redo
        if ((e.ctrlKey && e.key === 'y') || (e.ctrlKey && e.shiftKey && e.key === 'z')) {
            e.preventDefault();
            redo();
        }
    });

    // Prevent data loss on page unload
    window.addEventListener('beforeunload', (e) => {
        if (AppState.ui.isSaving) {
            e.preventDefault();
            e.returnValue = 'Changes are being saved...';
        }
    });
}

// ============================================================================
// Render Functions (will be implemented in components.js)
// ============================================================================

/**
 * Main render function
 */
function renderApp() {
    // This will be implemented in components.js
    // For now, just log
    console.log('Rendering app...', {
        trip: AppState.currentTrip,
        cities: AppState.cities.length,
        activities: AppState.activities.length
    });

    // Render components
    renderTripHeader();
    renderCitiesList();
    renderTimeline();
    updateSaveIndicator();
}

// Placeholder functions (will be implemented in components.js)
function renderTripHeader() { }
function renderCitiesList() { }
function renderTimeline() { }

// ============================================================================
// Initialize on DOM ready
// ============================================================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
