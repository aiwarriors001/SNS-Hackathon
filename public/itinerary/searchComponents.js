/**
 * Search UI Components for City Discovery
 * Handles rendering of search bar, results, filters, and discovery sections
 */

// ============================================================================
// Enhanced Add City Modal with Search
// ============================================================================

/**
 * Show enhanced add city modal with search
 */
function showAddCityModalWithSearch() {
    const trip = getTrip();
    const modal = document.getElementById('modal');
    const modalContent = document.getElementById('modal-content');

    // Reset search state
    resetSearch();

    modalContent.innerHTML = `
    <div class="modal-header">
      <h2>Discover & Add City</h2>
      <button class="icon-btn" onclick="closeModal()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
    <div class="modal-body modal-body-search">
      ${renderSearchInterface()}
    </div>
  `;

    modal.style.display = 'flex';

    // Focus search input
    setTimeout(() => {
        const searchInput = document.getElementById('city-search-input');
        if (searchInput) searchInput.focus();
    }, 100);

    // Setup search listeners
    setupSearchListeners();
}

/**
 * Render complete search interface
 * @returns {string} HTML string
 */
function renderSearchInterface() {
    return `
    <div class="search-interface">
      ${renderSearchBar()}
      <div class="search-content">
        <div class="search-main">
          ${renderSearchResults()}
        </div>
        <div class="search-sidebar">
          ${renderFilterPanel()}
        </div>
      </div>
    </div>
  `;
}

// ============================================================================
// Search Bar Component
// ============================================================================

/**
 * Render search bar with autocomplete
 * @returns {string} HTML string
 */
function renderSearchBar() {
    const recentSearches = getSearchHistory();

    return `
    <div class="search-bar-container">
      <div class="search-bar">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
        <input 
          type="text" 
          id="city-search-input" 
          class="search-input"
          placeholder="Search for a city... (e.g., Paris, Tokyo, Bali)"
          autocomplete="off"
        />
        ${SearchState.query ? `
          <button class="search-clear-btn" onclick="clearSearchInput()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        ` : ''}
      </div>
      
      <div id="autocomplete-dropdown" class="autocomplete-dropdown" style="display: none;">
        <!-- Autocomplete suggestions will be rendered here -->
      </div>
      
      ${recentSearches.length > 0 && !SearchState.hasSearched ? `
        <div class="recent-searches">
          <span class="recent-searches-label">Recent:</span>
          ${recentSearches.slice(0, 5).map(query => `
            <button class="recent-search-tag" onclick="performSearch('${sanitizeHTML(query)}'); renderSearchInterface();">
              ${sanitizeHTML(query)}
            </button>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Render autocomplete suggestions
 * @param {Object[]} suggestions - Array of city suggestions
 */
function renderAutocompleteSuggestions(suggestions) {
    const dropdown = document.getElementById('autocomplete-dropdown');
    if (!dropdown) return;

    if (suggestions.length === 0) {
        dropdown.style.display = 'none';
        return;
    }

    dropdown.innerHTML = suggestions.map(city => `
    <div class="autocomplete-item" onclick="selectCityFromAutocomplete('${city.id}')">
      <span class="autocomplete-emoji">${city.emoji}</span>
      <div class="autocomplete-info">
        <div class="autocomplete-name">${sanitizeHTML(city.name)}</div>
        <div class="autocomplete-meta">${city.country} • ${city.region}</div>
      </div>
      <div class="autocomplete-tags">
        ${city.tags.slice(0, 2).map(tag => `
          <span class="tag-mini">${tag}</span>
        `).join('')}
      </div>
    </div>
  `).join('');

    dropdown.style.display = 'block';
}

// ============================================================================
// Search Results Component
// ============================================================================

/**
 * Render search results
 * @returns {string} HTML string
 */
function renderSearchResults() {
    const results = SearchState.filteredResults.length > 0
        ? SearchState.filteredResults
        : (SearchState.hasSearched ? [] : null);

    // Show discovery section if no search performed
    if (!SearchState.hasSearched && results === null) {
        return renderDiscoverySection();
    }

    // Show no results state
    if (SearchState.hasSearched && results.length === 0) {
        return renderNoResultsState();
    }

    // Show results
    return `
    <div class="search-results">
      <div class="search-results-header">
        <h3>${results.length} ${results.length === 1 ? 'city' : 'cities'} found</h3>
        ${getActiveFilterCount() > 0 ? `
          <button class="btn btn-sm btn-secondary" onclick="clearAllFilters(); renderSearchInterface();">
            Clear Filters (${getActiveFilterCount()})
          </button>
        ` : ''}
      </div>
      <div class="city-grid">
        ${results.map(city => renderCitySearchCard(city)).join('')}
      </div>
    </div>
  `;
}

/**
 * Render city card for search results
 * @param {Object} city - City object
 * @returns {string} HTML string
 */
function renderCitySearchCard(city) {
    return `
    <div class="city-search-card" data-city-id="${city.id}">
      <div class="city-card-image" style="background-image: url('${city.imageUrl}')">
        <div class="city-card-emoji">${city.emoji}</div>
        <div class="city-card-popularity">
          <svg class="icon" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
          ${city.popularityScore}
        </div>
      </div>
      
      <div class="city-card-content">
        <h4 class="city-card-name">${sanitizeHTML(city.name)}</h4>
        <div class="city-card-location">${city.country} • ${city.region}</div>
        
        <div class="city-card-meta">
          <span class="city-cost-badge cost-${city.costIndex}">
            ${city.costIndex === 'budget' ? '💰' : city.costIndex === 'mid-range' ? '💰💰' : '💰💰💰'}
            ${city.costIndex.replace('-', ' ')}
          </span>
          <span class="city-popularity-badge popularity-${city.popularity}">
            ${city.popularity === 'trending' ? '🔥' : city.popularity === 'popular' ? '⭐' : '💎'}
            ${city.popularity.replace('-', ' ')}
          </span>
        </div>
        
        <div class="city-card-tags">
          ${city.tags.slice(0, 3).map(tag => `
            <span class="city-tag">${tag}</span>
          `).join('')}
        </div>
        
        <p class="city-card-description">${city.description}</p>
        
        <div class="city-card-info">
          <div class="city-info-item">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            Best: ${city.bestTimeToVisit}
          </div>
          <div class="city-info-item">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            ${city.averageDays} days
          </div>
        </div>
        
        <button class="btn btn-primary btn-block" onclick="selectCityFromSearch('${city.id}')">
          Select City
        </button>
      </div>
    </div>
  `;
}

// ============================================================================
// Filter Panel Component
// ============================================================================

/**
 * Render filter panel
 * @returns {string} HTML string
 */
function renderFilterPanel() {
    const activeCount = getActiveFilterCount();

    return `
    <div class="filter-panel">
      <div class="filter-header">
        <h3>Filters</h3>
        ${activeCount > 0 ? `
          <button class="filter-clear-all" onclick="clearAllFilters(); renderSearchInterface();">
            Clear All
          </button>
        ` : ''}
      </div>
      
      ${renderFilterSection('Region', 'regions', REGIONS)}
      ${renderFilterSection('Cost Index', 'costIndex', COST_INDEXES.map(c => ({ value: c, label: c.replace('-', ' ') })))}
      ${renderFilterSection('Popularity', 'popularity', POPULARITY_LEVELS.map(p => ({ value: p, label: p.replace('-', ' ') })))}
      ${renderFilterSection('Tags', 'tags', ALL_TAGS)}
    </div>
  `;
}

/**
 * Render individual filter section
 * @param {string} title - Section title
 * @param {string} filterType - Filter type key
 * @param {Array} options - Filter options
 * @returns {string} HTML string
 */
function renderFilterSection(title, filterType, options) {
    return `
    <div class="filter-section">
      <h4 class="filter-section-title">${title}</h4>
      <div class="filter-options">
        ${options.map(option => {
        const value = typeof option === 'string' ? option : option.value;
        const label = typeof option === 'string' ? option : option.label;
        const isActive = SearchState.filters[filterType].includes(value);

        return `
            <label class="filter-option ${isActive ? 'active' : ''}">
              <input 
                type="checkbox" 
                ${isActive ? 'checked' : ''}
                onchange="toggleFilter('${filterType}', '${value}'); renderSearchInterface();"
              />
              <span class="filter-label">${label}</span>
            </label>
          `;
    }).join('')}
      </div>
    </div>
  `;
}

// ============================================================================
// Discovery Section Component
// ============================================================================

/**
 * Render discovery section (shown when no search)
 * @returns {string} HTML string
 */
function renderDiscoverySection() {
    const trending = getTrendingCities(8);
    const budget = getBudgetCities(6);
    const seasonal = getSeasonalDestinations(new Date().getMonth() + 1, 6);

    return `
    <div class="discovery-section">
      <div class="discovery-header">
        <svg class="discovery-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"></circle>
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
        </svg>
        <h3>Not sure where to go?</h3>
        <p>Explore trending destinations and find your perfect city</p>
      </div>
      
      <div class="discovery-category">
        <div class="category-header">
          <h4>🔥 Trending Destinations</h4>
          <button class="btn-link" onclick="quickSearchByPopularity('trending'); renderSearchInterface();">
            View All →
          </button>
        </div>
        <div class="city-carousel">
          ${trending.map(city => renderCityCarouselCard(city)).join('')}
        </div>
      </div>
      
      <div class="discovery-category">
        <div class="category-header">
          <h4>💰 Budget-Friendly</h4>
          <button class="btn-link" onclick="quickSearchByCost('budget'); renderSearchInterface();">
            View All →
          </button>
        </div>
        <div class="city-carousel">
          ${budget.map(city => renderCityCarouselCard(city)).join('')}
        </div>
      </div>
      
      <div class="discovery-category">
        <div class="category-header">
          <h4>🌤️ Perfect for ${getMonthName(new Date().getMonth())}</h4>
          <button class="btn-link" onclick="quickSearchBySeason(); renderSearchInterface();">
            View All →
          </button>
        </div>
        <div class="city-carousel">
          ${seasonal.map(city => renderCityCarouselCard(city)).join('')}
        </div>
      </div>
      
      <div class="discovery-tags">
        <h4>Or explore by interest:</h4>
        <div class="tag-buttons">
          ${ALL_TAGS.map(tag => `
            <button class="tag-button" onclick="quickSearchByTag('${tag}'); renderSearchInterface();">
              ${tag}
            </button>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

/**
 * Render city carousel card (compact version)
 * @param {Object} city - City object
 * @returns {string} HTML string
 */
function renderCityCarouselCard(city) {
    return `
    <div class="city-carousel-card" onclick="selectCityFromSearch('${city.id}')">
      <div class="carousel-card-image" style="background-image: url('${city.imageUrl}')">
        <div class="carousel-card-emoji">${city.emoji}</div>
      </div>
      <div class="carousel-card-content">
        <h5>${sanitizeHTML(city.name)}</h5>
        <p>${city.country}</p>
        <div class="carousel-card-tags">
          ${city.tags.slice(0, 2).map(tag => `<span class="tag-mini">${tag}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

// ============================================================================
// Empty States
// ============================================================================

/**
 * Render no results state
 * @returns {string} HTML string
 */
function renderNoResultsState() {
    const query = SearchState.query;
    const suggestions = getPopularCities(4);

    return `
    <div class="no-results-state">
      <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8"></circle>
        <path d="m21 21-4.35-4.35"></path>
      </svg>
      <h3>No cities found for "${sanitizeHTML(query)}"</h3>
      <p>Try adjusting your search or explore these popular destinations:</p>
      
      <div class="suggestion-buttons">
        ${suggestions.map(city => `
          <button class="btn btn-secondary" onclick="performSearch('${city.name}'); renderSearchInterface();">
            ${city.emoji} ${city.name}
          </button>
        `).join('')}
      </div>
      
      <button class="btn btn-link" onclick="resetSearch(); renderSearchInterface();">
        ← Back to Discovery
      </button>
    </div>
  `;
}

// ============================================================================
// Event Handlers & Helpers
// ============================================================================

/**
 * Setup search event listeners
 */
function setupSearchListeners() {
    const searchInput = document.getElementById('city-search-input');
    if (!searchInput) return;

    // Search input with debounce
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        SearchState.query = query;

        // Show autocomplete
        if (query.length >= 2) {
            const suggestions = getAutocompleteSuggestions(query);
            renderAutocompleteSuggestions(suggestions);
        } else {
            const dropdown = document.getElementById('autocomplete-dropdown');
            if (dropdown) dropdown.style.display = 'none';
        }

        // Debounced search
        if (query.length >= 2) {
            debouncedSearch(query, (results) => {
                SearchState.results = results;
                SearchState.hasSearched = true;
                updateFilteredResults();
            });
        }
    });

    // Enter key to search
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const query = e.target.value;
            if (query.trim().length > 0) {
                performSearch(query);
                const modalBody = document.querySelector('.modal-body-search');
                if (modalBody) {
                    modalBody.innerHTML = renderSearchInterface();
                    setupSearchListeners();
                }
            }
        }
    });
}

/**
 * Clear search input
 */
function clearSearchInput() {
    const searchInput = document.getElementById('city-search-input');
    if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
    }
    resetSearch();
    const modalBody = document.querySelector('.modal-body-search');
    if (modalBody) {
        modalBody.innerHTML = renderSearchInterface();
        setupSearchListeners();
    }
}

/**
 * Select city from autocomplete
 * @param {string} cityId - City ID
 */
function selectCityFromAutocomplete(cityId) {
    selectCityFromSearch(cityId);
    const dropdown = document.getElementById('autocomplete-dropdown');
    if (dropdown) dropdown.style.display = 'none';
}

/**
 * Pre-fill city form with selected city data
 * @param {Object} city - City object
 */
function prefillCityForm(city) {
    const trip = getTrip();
    const modal = document.getElementById('modal');
    const modalContent = document.getElementById('modal-content');

    // Calculate smart dates
    const cities = getCities();
    let suggestedStartDate = trip.startDate;
    let suggestedEndDate = trip.endDate;

    if (cities.length > 0) {
        // Start after last city
        const lastCity = cities[cities.length - 1];
        const lastCityEnd = new Date(lastCity.endDate);
        lastCityEnd.setDate(lastCityEnd.getDate() + 1);
        suggestedStartDate = formatDate(lastCityEnd);

        // End based on average days
        const endDate = new Date(lastCityEnd);
        endDate.setDate(endDate.getDate() + city.averageDays - 1);
        suggestedEndDate = formatDate(endDate);

        // Ensure within trip range
        if (isDateAfter(suggestedEndDate, trip.endDate)) {
            suggestedEndDate = trip.endDate;
        }
    } else {
        // First city - use average days
        const endDate = new Date(trip.startDate);
        endDate.setDate(endDate.getDate() + city.averageDays - 1);
        suggestedEndDate = formatDate(endDate);
    }

    modalContent.innerHTML = `
    <div class="modal-header">
      <h2>Add ${sanitizeHTML(city.name)} to Your Trip</h2>
      <button class="icon-btn" onclick="closeModal()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
    <div class="modal-body">
      <div class="selected-city-preview">
        <div class="preview-image" style="background-image: url('${city.imageUrl}')"></div>
        <div class="preview-info">
          <h3>${city.emoji} ${sanitizeHTML(city.name)}</h3>
          <p>${city.country} • ${city.region}</p>
          <p class="preview-description">${city.description}</p>
          <div class="preview-meta">
            <span>Best time: ${city.bestTimeToVisit}</span>
            <span>Recommended: ${city.averageDays} days</span>
          </div>
        </div>
      </div>
      
      <form id="add-city-form" onsubmit="handleAddCityFromSearch(event, '${city.id}')">
        <div class="form-row">
          <div class="form-group">
            <label for="city-start-date">Start Date *</label>
            <input type="date" id="city-start-date" class="form-input" 
                   min="${trip.startDate}" max="${trip.endDate}" 
                   value="${suggestedStartDate}" required />
          </div>
          
          <div class="form-group">
            <label for="city-end-date">End Date *</label>
            <input type="date" id="city-end-date" class="form-input" 
                   min="${trip.startDate}" max="${trip.endDate}" 
                   value="${suggestedEndDate}" required />
          </div>
        </div>
        
        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" onclick="showAddCityModalWithSearch()">
            ← Back to Search
          </button>
          <button type="submit" class="btn btn-primary">Add to Trip</button>
        </div>
      </form>
    </div>
  `;
}

/**
 * Handle add city from search
 * @param {Event} e - Submit event
 * @param {string} cityId - City ID
 */
function handleAddCityFromSearch(e, cityId) {
    e.preventDefault();

    const city = CITIES_DATABASE.find(c => c.id === cityId);
    if (!city) return;

    const startDate = document.getElementById('city-start-date').value;
    const endDate = document.getElementById('city-end-date').value;

    addCity({
        name: city.name,
        startDate,
        endDate
    });

    closeModal();
    showNotification(`${city.name} added to your trip!`, 'success');
}

/**
 * Quick search by popularity
 * @param {string} popularity - Popularity level
 */
function quickSearchByPopularity(popularity) {
    clearAllFilters();
    SearchState.filters.popularity = [popularity];
    SearchState.results = CITIES_DATABASE;
    SearchState.hasSearched = true;
    updateFilteredResults();
}

/**
 * Quick search by season (current month)
 */
function quickSearchBySeason() {
    const seasonal = getSeasonalDestinations(new Date().getMonth() + 1, 50);
    SearchState.results = seasonal;
    SearchState.hasSearched = true;
    SearchState.filteredResults = seasonal;
}

/**
 * Get month name
 * @param {number} month - Month index (0-11)
 * @returns {string} Month name
 */
function getMonthName(month) {
    const months = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    return months[month];
}

/**
 * Update search UI
 */
function updateSearchUI() {
    const modalBody = document.querySelector('.modal-body-search');
    if (modalBody) {
        modalBody.innerHTML = renderSearchInterface();
        setupSearchListeners();
    }
}

// Override the original showAddCityModal to use the enhanced version
const originalShowAddCityModal = showAddCityModal;
showAddCityModal = showAddCityModalWithSearch;
