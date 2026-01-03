/**
 * UI Components for Itinerary Builder
 * Handles rendering of all UI elements
 */

// ============================================================================
// Trip Header Component
// ============================================================================

/**
 * Render trip header
 */
function renderTripHeader() {
    const header = document.getElementById('trip-header');
    if (!header) return;

    const trip = getTrip();
    if (!trip) return;

    const completeness = checkTripCompleteness(trip, getCities());

    header.innerHTML = `
    <div class="trip-header-content">
      <div class="trip-title-section">
        <input 
          type="text" 
          class="trip-name-input" 
          value="${sanitizeHTML(trip.name)}"
          placeholder="Trip Name"
          id="trip-name-input"
        />
        <div class="trip-progress">
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${completeness.percentage}%"></div>
          </div>
          <span class="progress-text">${completeness.percentage}% Complete</span>
        </div>
      </div>
      
      <div class="trip-dates-section">
        <div class="date-input-group">
          <label for="trip-start-date">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            Start
          </label>
          <input 
            type="date" 
            id="trip-start-date" 
            value="${trip.startDate}"
          />
        </div>
        
        <div class="date-separator">→</div>
        
        <div class="date-input-group">
          <label for="trip-end-date">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            End
          </label>
          <input 
            type="date" 
            id="trip-end-date" 
            value="${trip.endDate}"
          />
        </div>
        
        <div class="trip-duration">
          ${calculateDuration(trip.startDate, trip.endDate)} days
        </div>
      </div>
    </div>
  `;

    // Add event listeners
    document.getElementById('trip-name-input').addEventListener('input', (e) => {
        updateTrip({ name: e.target.value });
    });

    document.getElementById('trip-start-date').addEventListener('change', (e) => {
        updateTrip({ startDate: e.target.value });
    });

    document.getElementById('trip-end-date').addEventListener('change', (e) => {
        updateTrip({ endDate: e.target.value });
    });
}

// ============================================================================
// Cities List Component
// ============================================================================

/**
 * Render cities list
 */
function renderCitiesList() {
    const container = document.getElementById('cities-container');
    if (!container) return;

    const cities = getCities();

    if (cities.length === 0) {
        container.innerHTML = renderEmptyState('cities');
        return;
    }

    container.innerHTML = `
    <div class="cities-list" id="cities-list">
      ${cities.map((city, index) => renderCityCard(city, index)).join('')}
    </div>
    <button class="btn btn-primary add-city-btn" id="add-city-btn">
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
      </svg>
      Add City
    </button>
  `;

    // Make cities draggable
    cities.forEach((city, index) => {
        const cityCard = document.querySelector(`[data-city-id="${city.id}"]`);
        if (cityCard) {
            makeCityDraggable(cityCard, city.id, index);
            addKeyboardSupport(cityCard, index);
            addTouchSupport(cityCard);
        }
    });

    // Add city button listener
    document.getElementById('add-city-btn').addEventListener('click', showAddCityModal);
}

/**
 * Render city card
 * @param {Object} city - City object
 * @param {number} index - City index
 * @returns {string} HTML string
 */
function renderCityCard(city, index) {
    const isExpanded = AppState.ui.expandedCities.has(city.id);
    const activities = getActivitiesForCity(city.id);
    const completeness = checkCityCompleteness(city, activities);
    const validation = validateCity(city, getTrip());
    const overlaps = checkCityOverlaps(city, getCities());

    const hasErrors = validation.length > 0;
    const hasWarnings = overlaps.length > 0;

    return `
    <div class="city-card ${isExpanded ? 'expanded' : ''} ${hasErrors ? 'has-errors' : ''}" 
         data-city-id="${city.id}" 
         data-index="${index}">
      
      <div class="city-card-header" onclick="toggleCityExpansion('${city.id}')">
        <div class="drag-handle" title="Drag to reorder">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <circle cx="9" cy="5" r="1.5"></circle>
            <circle cx="9" cy="12" r="1.5"></circle>
            <circle cx="9" cy="19" r="1.5"></circle>
            <circle cx="15" cy="5" r="1.5"></circle>
            <circle cx="15" cy="12" r="1.5"></circle>
            <circle cx="15" cy="19" r="1.5"></circle>
          </svg>
        </div>
        
        <div class="city-order-badge">${index + 1}</div>
        
        <div class="city-header-content">
          <h3 class="city-name">${sanitizeHTML(city.name)}</h3>
          <div class="city-dates">
            ${formatDateDisplay(city.startDate)} - ${formatDateDisplay(city.endDate)}
            <span class="city-duration">(${calculateDuration(city.startDate, city.endDate)} days)</span>
          </div>
          ${hasErrors || hasWarnings ? `
            <div class="validation-messages">
              ${validation.map(err => `
                <span class="validation-error">⚠️ ${err.message}</span>
              `).join('')}
              ${overlaps.map(warn => `
                <span class="validation-warning">⚡ ${warn.message}</span>
              `).join('')}
            </div>
          ` : ''}
        </div>
        
        <div class="city-stats">
          <div class="stat">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 11 12 14 22 4"></polyline>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
            </svg>
            ${activities.length} ${activities.length === 1 ? 'activity' : 'activities'}
          </div>
          <div class="completion-badge ${completeness.isComplete ? 'complete' : ''}">
            ${completeness.percentage}%
          </div>
        </div>
        
        <button class="icon-btn delete-city-btn" onclick="event.stopPropagation(); deleteCity('${city.id}')" title="Delete city">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
        
        <div class="expand-icon ${isExpanded ? 'expanded' : ''}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </div>
      
      <div class="city-card-body" style="display: ${isExpanded ? 'block' : 'none'}">
        ${renderCityDetails(city)}
        ${renderActivitiesList(city.id, activities)}
      </div>
    </div>
  `;
}

/**
 * Render city details (editable)
 * @param {Object} city - City object
 * @returns {string} HTML string
 */
function renderCityDetails(city) {
    return `
    <div class="city-details">
      <div class="form-group">
        <label>City Name</label>
        <input 
          type="text" 
          class="form-input" 
          value="${sanitizeHTML(city.name)}"
          onchange="updateCity('${city.id}', { name: this.value })"
          placeholder="Enter city name"
        />
      </div>
      
      <div class="form-row">
        <div class="form-group">
          <label>Start Date</label>
          <input 
            type="date" 
            class="form-input" 
            value="${city.startDate}"
            onchange="updateCity('${city.id}', { startDate: this.value })"
          />
        </div>
        
        <div class="form-group">
          <label>End Date</label>
          <input 
            type="date" 
            class="form-input" 
            value="${city.endDate}"
            onchange="updateCity('${city.id}', { endDate: this.value })"
          />
        </div>
      </div>
    </div>
  `;
}

// ============================================================================
// Activities List Component
// ============================================================================

/**
 * Render activities list
 * @param {string} cityId - City ID
 * @param {Object[]} activities - Array of activities
 * @returns {string} HTML string
 */
function renderActivitiesList(cityId, activities) {
    return `
    <div class="activities-section">
      <div class="activities-header">
        <h4>Activities</h4>
        <button class="btn btn-sm btn-secondary" onclick="showAddActivityModal('${cityId}')">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add Activity
        </button>
      </div>
      
      ${activities.length === 0 ? `
        <div class="empty-activities">
          <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 11 12 14 22 4"></polyline>
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
          </svg>
          <p>No activities yet. Add your first activity!</p>
        </div>
      ` : `
        <div class="activities-list">
          ${activities.map(activity => renderActivityItem(activity)).join('')}
        </div>
      `}
    </div>
  `;
}

/**
 * Render activity item
 * @param {Object} activity - Activity object
 * @returns {string} HTML string
 */
function renderActivityItem(activity) {
    return `
    <div class="activity-item" data-activity-id="${activity.id}">
      <div class="activity-checkbox">
        <input type="checkbox" id="activity-${activity.id}" />
      </div>
      
      <div class="activity-content">
        <div class="activity-name">${sanitizeHTML(activity.name)}</div>
        ${activity.date || activity.time ? `
          <div class="activity-datetime">
            ${activity.date ? `
              <span class="activity-date">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                ${formatDateDisplay(activity.date)}
              </span>
            ` : ''}
            ${activity.time ? `
              <span class="activity-time">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                ${activity.time}
              </span>
            ` : ''}
          </div>
        ` : ''}
        ${activity.notes ? `
          <div class="activity-notes">${sanitizeHTML(activity.notes)}</div>
        ` : ''}
      </div>
      
      <button class="icon-btn delete-activity-btn" onclick="deleteActivity('${activity.id}')" title="Delete activity">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
  `;
}

// ============================================================================
// Timeline Component
// ============================================================================

/**
 * Render timeline visualization
 */
function renderTimeline() {
    const container = document.getElementById('timeline-container');
    if (!container) return;

    const trip = getTrip();
    const cities = getCities();

    if (!trip || cities.length === 0) {
        container.style.display = 'none';
        return;
    }

    container.style.display = 'block';

    const tripDuration = calculateDuration(trip.startDate, trip.endDate);
    const tripStart = new Date(trip.startDate);

    container.innerHTML = `
    <div class="timeline-header">
      <h3>Trip Timeline</h3>
      <span class="timeline-duration">${tripDuration} days</span>
    </div>
    <div class="timeline">
      <div class="timeline-track">
        ${cities.map(city => {
        const cityStart = new Date(city.startDate);
        const cityDuration = calculateDuration(city.startDate, city.endDate);
        const offsetDays = Math.floor((cityStart - tripStart) / (1000 * 60 * 60 * 24));
        const leftPercent = (offsetDays / tripDuration) * 100;
        const widthPercent = (cityDuration / tripDuration) * 100;

        return `
            <div class="timeline-segment" 
                 style="left: ${leftPercent}%; width: ${widthPercent}%"
                 title="${city.name}: ${formatDateDisplay(city.startDate)} - ${formatDateDisplay(city.endDate)}"
                 onclick="toggleCityExpansion('${city.id}')">
              <div class="timeline-segment-label">${sanitizeHTML(city.name)}</div>
              <div class="timeline-segment-duration">${cityDuration}d</div>
            </div>
          `;
    }).join('')}
      </div>
      <div class="timeline-dates">
        <span>${formatDateDisplay(trip.startDate)}</span>
        <span>${formatDateDisplay(trip.endDate)}</span>
      </div>
    </div>
  `;
}

// ============================================================================
// Empty States
// ============================================================================

/**
 * Render empty state
 * @param {string} type - Type of empty state
 * @returns {string} HTML string
 */
function renderEmptyState(type) {
    switch (type) {
        case 'cities':
            return `
        <div class="empty-state">
          <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          <h3>No cities yet</h3>
          <p>Start building your itinerary by adding your first destination</p>
          <button class="btn btn-primary" onclick="showAddCityModal()">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add First City
          </button>
        </div>
      `;
        default:
            return '';
    }
}

// ============================================================================
// Modals
// ============================================================================

/**
 * Show add city modal
 */
function showAddCityModal() {
    const trip = getTrip();
    const modal = document.getElementById('modal');
    const modalContent = document.getElementById('modal-content');

    modalContent.innerHTML = `
    <div class="modal-header">
      <h2>Add City</h2>
      <button class="icon-btn" onclick="closeModal()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
    <div class="modal-body">
      <form id="add-city-form" onsubmit="handleAddCity(event)">
        <div class="form-group">
          <label for="city-name">City Name *</label>
          <input type="text" id="city-name" class="form-input" required placeholder="e.g., Paris, Tokyo, New York" />
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label for="city-start-date">Start Date *</label>
            <input type="date" id="city-start-date" class="form-input" 
                   min="${trip.startDate}" max="${trip.endDate}" 
                   value="${trip.startDate}" required />
          </div>
          
          <div class="form-group">
            <label for="city-end-date">End Date *</label>
            <input type="date" id="city-end-date" class="form-input" 
                   min="${trip.startDate}" max="${trip.endDate}" 
                   value="${trip.endDate}" required />
          </div>
        </div>
        
        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
          <button type="submit" class="btn btn-primary">Add City</button>
        </div>
      </form>
    </div>
  `;

    modal.style.display = 'flex';
    document.getElementById('city-name').focus();
}

/**
 * Show add activity modal
 * @param {string} cityId - City ID
 */
function showAddActivityModal(cityId) {
    const city = getCityById(cityId);
    if (!city) return;

    const modal = document.getElementById('modal');
    const modalContent = document.getElementById('modal-content');

    modalContent.innerHTML = `
    <div class="modal-header">
      <h2>Add Activity to ${sanitizeHTML(city.name)}</h2>
      <button class="icon-btn" onclick="closeModal()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
    <div class="modal-body">
      <form id="add-activity-form" onsubmit="handleAddActivity(event, '${cityId}')">
        <div class="form-group">
          <label for="activity-name">Activity Name *</label>
          <input type="text" id="activity-name" class="form-input" required placeholder="e.g., Visit Eiffel Tower" />
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label for="activity-date">Date (optional)</label>
            <input type="date" id="activity-date" class="form-input" 
                   min="${city.startDate}" max="${city.endDate}" />
          </div>
          
          <div class="form-group">
            <label for="activity-time">Time (optional)</label>
            <input type="time" id="activity-time" class="form-input" />
          </div>
        </div>
        
        <div class="form-group">
          <label for="activity-notes">Notes (optional)</label>
          <textarea id="activity-notes" class="form-input" rows="3" placeholder="Add any additional details..."></textarea>
        </div>
        
        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
          <button type="submit" class="btn btn-primary">Add Activity</button>
        </div>
      </form>
    </div>
  `;

    modal.style.display = 'flex';
    document.getElementById('activity-name').focus();
}

/**
 * Close modal
 */
function closeModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
}

/**
 * Handle add city form submission
 * @param {Event} e - Submit event
 */
function handleAddCity(e) {
    e.preventDefault();

    const name = document.getElementById('city-name').value;
    const startDate = document.getElementById('city-start-date').value;
    const endDate = document.getElementById('city-end-date').value;

    addCity({ name, startDate, endDate });
    closeModal();
    showNotification('City added successfully', 'success');
}

/**
 * Handle add activity form submission
 * @param {Event} e - Submit event
 * @param {string} cityId - City ID
 */
function handleAddActivity(e, cityId) {
    e.preventDefault();

    const name = document.getElementById('activity-name').value;
    const date = document.getElementById('activity-date').value;
    const time = document.getElementById('activity-time').value;
    const notes = document.getElementById('activity-notes').value;

    addActivity(cityId, { name, date, time, notes });
    closeModal();
    showNotification('Activity added successfully', 'success');
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('modal');
    if (e.target === modal) {
        closeModal();
    }
});
