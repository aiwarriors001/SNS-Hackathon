/**
 * Utility Functions for Itinerary Builder
 * Provides UUID generation, date formatting, storage helpers, and common utilities
 */

// ============================================================================
// UUID Generation
// ============================================================================

/**
 * Generate a UUID v4
 * @returns {string} UUID string
 */
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// ============================================================================
// Date Utilities
// ============================================================================

/**
 * Format date to YYYY-MM-DD
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Formatted date string
 */
function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Format date for display (e.g., "Jan 15, 2026")
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Formatted date string
 */
function formatDateDisplay(date) {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';

  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

/**
 * Format time to HH:MM
 * @param {string} time - Time string
 * @returns {string} Formatted time string
 */
function formatTime(time) {
  if (!time) return '';
  return time;
}

/**
 * Parse date string to Date object
 * @param {string} dateStr - Date string (YYYY-MM-DD)
 * @returns {Date|null} Date object or null
 */
function parseDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? null : d;
}

/**
 * Check if date1 is before date2
 * @param {Date|string} date1 
 * @param {Date|string} date2 
 * @returns {boolean}
 */
function isDateBefore(date1, date2) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return d1 < d2;
}

/**
 * Check if date1 is after date2
 * @param {Date|string} date1 
 * @param {Date|string} date2 
 * @returns {boolean}
 */
function isDateAfter(date1, date2) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return d1 > d2;
}

/**
 * Check if date is between start and end (inclusive)
 * @param {Date|string} date 
 * @param {Date|string} start 
 * @param {Date|string} end 
 * @returns {boolean}
 */
function isDateInRange(date, start, end) {
  const d = new Date(date);
  const s = new Date(start);
  const e = new Date(end);
  return d >= s && d <= e;
}

/**
 * Calculate duration in days between two dates
 * @param {Date|string} start 
 * @param {Date|string} end 
 * @returns {number} Number of days
 */
function calculateDuration(start, end) {
  const s = new Date(start);
  const e = new Date(end);
  const diff = e - s;
  return Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1; // +1 to include both days
}

// ============================================================================
// LocalStorage Helpers
// ============================================================================

let STORAGE_KEYS = {
  TRIP: 'itinerary_trip',
  CITIES: 'itinerary_cities',
  ACTIVITIES: 'itinerary_activities',
  UI_STATE: 'itinerary_ui_state'
};

/**
 * Initialize storage keys with a specific namespace (Trip ID)
 * @param {string} tripId - The Trip ID to namespace data with
 */
function initStorage(tripId) {
  if (!tripId) return;

  // Check if we are linking from the main React app
  // We want to keep separate detailed data for each trip
  STORAGE_KEYS = {
    TRIP: `itinerary_trip_${tripId}`,
    CITIES: `itinerary_cities_${tripId}`,
    ACTIVITIES: `itinerary_activities_${tripId}`,
    UI_STATE: `itinerary_ui_state_${tripId}`
  };
  console.log('Storage initialized for Trip ID:', tripId);
}

/**
 * Save data to localStorage
 * @param {string} key - Storage key
 * @param {*} data - Data to save
 */
function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
    // Handle quota exceeded error
    if (e.name === 'QuotaExceededError') {
      alert('Storage quota exceeded. Please clear some data.');
    }
  }
}

/**
 * Load data from localStorage
 * @param {string} key - Storage key
 * @returns {*} Parsed data or null
 */
function loadFromStorage(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.error('Failed to load from localStorage:', e);
    return null;
  }
}

/**
 * Remove data from localStorage
 * @param {string} key - Storage key
 */
function removeFromStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.error('Failed to remove from localStorage:', e);
  }
}

/**
 * Clear all app data from localStorage
 */
function clearAllStorage() {
  Object.values(STORAGE_KEYS).forEach(key => {
    removeFromStorage(key);
  });
}

// ============================================================================
// Debounce & Throttle
// ============================================================================

/**
 * Debounce function - delays execution until after wait time has elapsed
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function - limits execution to once per wait period
 * @param {Function} func - Function to throttle
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(func, wait) {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, wait);
    }
  };
}

// ============================================================================
// Deep Clone
// ============================================================================

/**
 * Deep clone an object
 * @param {*} obj - Object to clone
 * @returns {*} Cloned object
 */
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  if (obj instanceof Array) return obj.map(item => deepClone(item));

  const clonedObj = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clonedObj[key] = deepClone(obj[key]);
    }
  }
  return clonedObj;
}

// ============================================================================
// Array Utilities
// ============================================================================

/**
 * Move array element from one index to another
 * @param {Array} arr - Array to modify
 * @param {number} fromIndex - Source index
 * @param {number} toIndex - Destination index
 * @returns {Array} Modified array
 */
function moveArrayElement(arr, fromIndex, toIndex) {
  const element = arr[fromIndex];
  arr.splice(fromIndex, 1);
  arr.splice(toIndex, 0, element);
  return arr;
}

/**
 * Sort array by property
 * @param {Array} arr - Array to sort
 * @param {string} property - Property to sort by
 * @param {boolean} ascending - Sort direction
 * @returns {Array} Sorted array
 */
function sortByProperty(arr, property, ascending = true) {
  return arr.sort((a, b) => {
    if (a[property] < b[property]) return ascending ? -1 : 1;
    if (a[property] > b[property]) return ascending ? 1 : -1;
    return 0;
  });
}

// ============================================================================
// DOM Utilities
// ============================================================================

/**
 * Create element with attributes and children
 * @param {string} tag - HTML tag name
 * @param {Object} attrs - Attributes object
 * @param {Array|string} children - Child elements or text
 * @returns {HTMLElement} Created element
 */
function createElement(tag, attrs = {}, children = []) {
  const element = document.createElement(tag);

  // Set attributes
  Object.keys(attrs).forEach(key => {
    if (key === 'className') {
      element.className = attrs[key];
    } else if (key === 'dataset') {
      Object.keys(attrs[key]).forEach(dataKey => {
        element.dataset[dataKey] = attrs[key][dataKey];
      });
    } else if (key.startsWith('on')) {
      const eventName = key.substring(2).toLowerCase();
      element.addEventListener(eventName, attrs[key]);
    } else {
      element.setAttribute(key, attrs[key]);
    }
  });

  // Add children
  if (typeof children === 'string') {
    element.textContent = children;
  } else if (Array.isArray(children)) {
    children.forEach(child => {
      if (typeof child === 'string') {
        element.appendChild(document.createTextNode(child));
      } else if (child instanceof HTMLElement) {
        element.appendChild(child);
      }
    });
  }

  return element;
}

/**
 * Show element
 * @param {HTMLElement} element 
 */
function showElement(element) {
  if (element) element.style.display = '';
}

/**
 * Hide element
 * @param {HTMLElement} element 
 */
function hideElement(element) {
  if (element) element.style.display = 'none';
}

/**
 * Toggle element visibility
 * @param {HTMLElement} element 
 */
function toggleElement(element) {
  if (element) {
    element.style.display = element.style.display === 'none' ? '' : 'none';
  }
}

// ============================================================================
// Validation Helpers
// ============================================================================

/**
 * Check if string is empty or whitespace
 * @param {string} str 
 * @returns {boolean}
 */
function isEmpty(str) {
  return !str || str.trim().length === 0;
}

/**
 * Sanitize HTML to prevent XSS
 * @param {string} str 
 * @returns {string}
 */
function sanitizeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ============================================================================
// Export for use in other modules
// ============================================================================

// All functions are globally available since we're using vanilla JS
