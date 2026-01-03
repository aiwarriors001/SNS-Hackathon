/**
 * Validation Engine for Itinerary Builder
 * Handles all data validation, constraint checking, and error generation
 */

// ============================================================================
// Validation Error Class
// ============================================================================

class ValidationError {
    constructor(field, message, type = 'error') {
        this.field = field;
        this.message = message;
        this.type = type; // 'error' or 'warning'
    }
}

// ============================================================================
// Trip Validation
// ============================================================================

/**
 * Validate trip data
 * @param {Object} trip - Trip object
 * @returns {ValidationError[]} Array of validation errors
 */
function validateTrip(trip) {
    const errors = [];

    if (!trip) {
        errors.push(new ValidationError('trip', 'Trip data is required'));
        return errors;
    }

    // Name validation
    if (isEmpty(trip.name)) {
        errors.push(new ValidationError('name', 'Trip name is required'));
    }

    // Date validation
    if (!trip.startDate) {
        errors.push(new ValidationError('startDate', 'Start date is required'));
    }

    if (!trip.endDate) {
        errors.push(new ValidationError('endDate', 'End date is required'));
    }

    // Date range validation
    if (trip.startDate && trip.endDate) {
        if (isDateAfter(trip.startDate, trip.endDate)) {
            errors.push(new ValidationError('dateRange', 'Start date must be before end date'));
        }
    }

    return errors;
}

// ============================================================================
// City Validation
// ============================================================================

/**
 * Validate city data
 * @param {Object} city - City object
 * @param {Object} trip - Parent trip object
 * @returns {ValidationError[]} Array of validation errors
 */
function validateCity(city, trip) {
    const errors = [];

    if (!city) {
        errors.push(new ValidationError('city', 'City data is required'));
        return errors;
    }

    // Name validation
    if (isEmpty(city.name)) {
        errors.push(new ValidationError('name', 'City name is required'));
    }

    // Date validation
    if (!city.startDate) {
        errors.push(new ValidationError('startDate', 'Start date is required'));
    }

    if (!city.endDate) {
        errors.push(new ValidationError('endDate', 'End date is required'));
    }

    // Date range validation
    if (city.startDate && city.endDate) {
        if (isDateAfter(city.startDate, city.endDate)) {
            errors.push(new ValidationError('dateRange', 'Start date must be before end date'));
        }
    }

    // Trip date range validation
    if (trip && city.startDate && city.endDate) {
        if (isDateBefore(city.startDate, trip.startDate)) {
            errors.push(new ValidationError('startDate',
                `City start date cannot be before trip start date (${formatDateDisplay(trip.startDate)})`));
        }

        if (isDateAfter(city.endDate, trip.endDate)) {
            errors.push(new ValidationError('endDate',
                `City end date cannot be after trip end date (${formatDateDisplay(trip.endDate)})`));
        }
    }

    return errors;
}

/**
 * Check for overlapping city dates
 * @param {Object} city - City to check
 * @param {Object[]} allCities - All cities in the trip
 * @returns {ValidationError[]} Array of validation warnings
 */
function checkCityOverlaps(city, allCities) {
    const warnings = [];

    if (!city.startDate || !city.endDate) return warnings;

    const cityStart = new Date(city.startDate);
    const cityEnd = new Date(city.endDate);

    allCities.forEach(otherCity => {
        // Skip self
        if (otherCity.id === city.id) return;

        if (!otherCity.startDate || !otherCity.endDate) return;

        const otherStart = new Date(otherCity.startDate);
        const otherEnd = new Date(otherCity.endDate);

        // Check for overlap
        const hasOverlap = (cityStart <= otherEnd) && (cityEnd >= otherStart);

        if (hasOverlap) {
            warnings.push(new ValidationError('dateRange',
                `Date range overlaps with ${otherCity.name}`, 'warning'));
        }
    });

    return warnings;
}

/**
 * Validate city order sequence
 * @param {Object[]} cities - Array of cities
 * @returns {boolean} True if order is valid
 */
function validateCityOrder(cities) {
    const orders = cities.map(c => c.order);
    const uniqueOrders = new Set(orders);

    // Check for duplicates
    if (orders.length !== uniqueOrders.size) {
        return false;
    }

    // Check for sequential order (0, 1, 2, ...)
    const sortedOrders = [...orders].sort((a, b) => a - b);
    for (let i = 0; i < sortedOrders.length; i++) {
        if (sortedOrders[i] !== i) {
            return false;
        }
    }

    return true;
}

/**
 * Fix city order sequence
 * @param {Object[]} cities - Array of cities
 * @returns {Object[]} Cities with corrected order
 */
function fixCityOrder(cities) {
    return cities
        .sort((a, b) => a.order - b.order)
        .map((city, index) => ({
            ...city,
            order: index
        }));
}

// ============================================================================
// Activity Validation
// ============================================================================

/**
 * Validate activity data
 * @param {Object} activity - Activity object
 * @param {Object} city - Parent city object
 * @returns {ValidationError[]} Array of validation errors
 */
function validateActivity(activity, city) {
    const errors = [];

    if (!activity) {
        errors.push(new ValidationError('activity', 'Activity data is required'));
        return errors;
    }

    // Name validation
    if (isEmpty(activity.name)) {
        errors.push(new ValidationError('name', 'Activity name is required'));
    }

    // Date validation (if provided)
    if (activity.date && city) {
        if (!isDateInRange(activity.date, city.startDate, city.endDate)) {
            errors.push(new ValidationError('date',
                `Activity date must be between ${formatDateDisplay(city.startDate)} and ${formatDateDisplay(city.endDate)}`));
        }
    }

    // Time validation (basic format check)
    if (activity.time && !isValidTimeFormat(activity.time)) {
        errors.push(new ValidationError('time', 'Invalid time format (use HH:MM)'));
    }

    return errors;
}

/**
 * Validate time format (HH:MM)
 * @param {string} time - Time string
 * @returns {boolean} True if valid
 */
function isValidTimeFormat(time) {
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    return timeRegex.test(time);
}

// ============================================================================
// Batch Validation
// ============================================================================

/**
 * Validate entire itinerary
 * @param {Object} trip - Trip object
 * @param {Object[]} cities - Array of cities
 * @param {Object[]} activities - Array of activities
 * @returns {Object} Validation result with errors and warnings
 */
function validateItinerary(trip, cities, activities) {
    const result = {
        isValid: true,
        errors: [],
        warnings: []
    };

    // Validate trip
    const tripErrors = validateTrip(trip);
    result.errors.push(...tripErrors);

    // Validate cities
    cities.forEach(city => {
        const cityErrors = validateCity(city, trip);
        result.errors.push(...cityErrors.map(e => ({
            ...e,
            cityId: city.id,
            cityName: city.name
        })));

        // Check overlaps
        const overlapWarnings = checkCityOverlaps(city, cities);
        result.warnings.push(...overlapWarnings.map(w => ({
            ...w,
            cityId: city.id,
            cityName: city.name
        })));
    });

    // Validate city order
    if (!validateCityOrder(cities)) {
        result.warnings.push(new ValidationError('cityOrder',
            'City order sequence is invalid and will be auto-corrected', 'warning'));
    }

    // Validate activities
    activities.forEach(activity => {
        const city = cities.find(c => c.id === activity.cityId);
        if (city) {
            const activityErrors = validateActivity(activity, city);
            result.errors.push(...activityErrors.map(e => ({
                ...e,
                activityId: activity.id,
                activityName: activity.name,
                cityId: city.id,
                cityName: city.name
            })));
        }
    });

    result.isValid = result.errors.length === 0;

    return result;
}

// ============================================================================
// Real-time Validation
// ============================================================================

/**
 * Validate field in real-time
 * @param {string} entityType - 'trip', 'city', or 'activity'
 * @param {string} field - Field name
 * @param {*} value - Field value
 * @param {Object} context - Additional context (trip, city, etc.)
 * @returns {ValidationError|null} Validation error or null
 */
function validateField(entityType, field, value, context = {}) {
    switch (entityType) {
        case 'trip':
            return validateTripField(field, value, context);
        case 'city':
            return validateCityField(field, value, context);
        case 'activity':
            return validateActivityField(field, value, context);
        default:
            return null;
    }
}

/**
 * Validate trip field
 */
function validateTripField(field, value, context) {
    switch (field) {
        case 'name':
            if (isEmpty(value)) {
                return new ValidationError(field, 'Trip name is required');
            }
            break;
        case 'startDate':
            if (!value) {
                return new ValidationError(field, 'Start date is required');
            }
            if (context.endDate && isDateAfter(value, context.endDate)) {
                return new ValidationError(field, 'Start date must be before end date');
            }
            break;
        case 'endDate':
            if (!value) {
                return new ValidationError(field, 'End date is required');
            }
            if (context.startDate && isDateBefore(value, context.startDate)) {
                return new ValidationError(field, 'End date must be after start date');
            }
            break;
    }
    return null;
}

/**
 * Validate city field
 */
function validateCityField(field, value, context) {
    switch (field) {
        case 'name':
            if (isEmpty(value)) {
                return new ValidationError(field, 'City name is required');
            }
            break;
        case 'startDate':
            if (!value) {
                return new ValidationError(field, 'Start date is required');
            }
            if (context.endDate && isDateAfter(value, context.endDate)) {
                return new ValidationError(field, 'Start date must be before end date');
            }
            if (context.trip && isDateBefore(value, context.trip.startDate)) {
                return new ValidationError(field,
                    `Cannot be before trip start date (${formatDateDisplay(context.trip.startDate)})`);
            }
            break;
        case 'endDate':
            if (!value) {
                return new ValidationError(field, 'End date is required');
            }
            if (context.startDate && isDateBefore(value, context.startDate)) {
                return new ValidationError(field, 'End date must be after start date');
            }
            if (context.trip && isDateAfter(value, context.trip.endDate)) {
                return new ValidationError(field,
                    `Cannot be after trip end date (${formatDateDisplay(context.trip.endDate)})`);
            }
            break;
    }
    return null;
}

/**
 * Validate activity field
 */
function validateActivityField(field, value, context) {
    switch (field) {
        case 'name':
            if (isEmpty(value)) {
                return new ValidationError(field, 'Activity name is required');
            }
            break;
        case 'date':
            if (value && context.city) {
                if (!isDateInRange(value, context.city.startDate, context.city.endDate)) {
                    return new ValidationError(field,
                        `Must be between ${formatDateDisplay(context.city.startDate)} and ${formatDateDisplay(context.city.endDate)}`);
                }
            }
            break;
        case 'time':
            if (value && !isValidTimeFormat(value)) {
                return new ValidationError(field, 'Invalid time format (use HH:MM)');
            }
            break;
    }
    return null;
}

// ============================================================================
// Completeness Checks
// ============================================================================

/**
 * Check if trip is complete
 * @param {Object} trip 
 * @param {Object[]} cities 
 * @returns {Object} Completeness status
 */
function checkTripCompleteness(trip, cities) {
    const status = {
        isComplete: false,
        percentage: 0,
        missing: []
    };

    let completed = 0;
    const total = 3; // name, dates, at least one city

    if (trip.name) completed++;
    if (trip.startDate && trip.endDate) completed++;
    if (cities.length > 0) completed++;
    else status.missing.push('Add at least one city');

    status.percentage = Math.round((completed / total) * 100);
    status.isComplete = completed === total;

    return status;
}

/**
 * Check if city is complete
 * @param {Object} city 
 * @param {Object[]} activities 
 * @returns {Object} Completeness status
 */
function checkCityCompleteness(city, activities) {
    const status = {
        isComplete: false,
        percentage: 0,
        missing: []
    };

    let completed = 0;
    const total = 3; // name, dates, at least one activity

    if (city.name) completed++;
    if (city.startDate && city.endDate) completed++;

    const cityActivities = activities.filter(a => a.cityId === city.id);
    if (cityActivities.length > 0) completed++;
    else status.missing.push('Add at least one activity');

    status.percentage = Math.round((completed / total) * 100);
    status.isComplete = completed === total;

    return status;
}
