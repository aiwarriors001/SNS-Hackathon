/**
 * Search Engine for City Discovery
 * Implements fuzzy search, autocomplete, and filtering
 */

// ============================================================================
// Search State
// ============================================================================

const SearchState = {
    query: '',
    results: [],
    filteredResults: [],
    filters: {
        regions: [],
        countries: [],
        costIndex: [],
        popularity: [],
        tags: []
    },
    isLoading: false,
    hasSearched: false,
    selectedCity: null,
    searchHistory: []
};

// ============================================================================
// Fuzzy Search Algorithm
// ============================================================================

/**
 * Calculate Levenshtein distance between two strings
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {number} Edit distance
 */
function levenshteinDistance(str1, str2) {
    const len1 = str1.length;
    const len2 = str2.length;
    const matrix = [];

    // Initialize matrix
    for (let i = 0; i <= len1; i++) {
        matrix[i] = [i];
    }
    for (let j = 0; j <= len2; j++) {
        matrix[0][j] = j;
    }

    // Fill matrix
    for (let i = 1; i <= len1; i++) {
        for (let j = 1; j <= len2; j++) {
            const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;
            matrix[i][j] = Math.min(
                matrix[i - 1][j] + 1,      // deletion
                matrix[i][j - 1] + 1,      // insertion
                matrix[i - 1][j - 1] + cost // substitution
            );
        }
    }

    return matrix[len1][len2];
}

/**
 * Calculate similarity score between two strings (0-1)
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {number} Similarity score (0 = no match, 1 = perfect match)
 */
function calculateSimilarity(str1, str2) {
    const s1 = str1.toLowerCase();
    const s2 = str2.toLowerCase();

    // Exact match
    if (s1 === s2) return 1;

    // Starts with (high score)
    if (s2.startsWith(s1)) return 0.9;

    // Contains (medium score)
    if (s2.includes(s1)) return 0.7;

    // Fuzzy match using Levenshtein distance
    const maxLen = Math.max(s1.length, s2.length);
    const distance = levenshteinDistance(s1, s2);
    const similarity = 1 - (distance / maxLen);

    return similarity;
}

/**
 * Search cities with fuzzy matching
 * @param {string} query - Search query
 * @param {Object} options - Search options
 * @returns {Object[]} Array of matching cities
 */
function searchCities(query, options = {}) {
    if (!query || query.trim().length === 0) {
        return [];
    }

    const normalizedQuery = query.toLowerCase().trim();
    const minScore = options.minScore || 0.3;

    // Calculate scores for each city
    const scoredCities = CITIES_DATABASE.map(city => {
        // Calculate similarity scores
        const nameScore = calculateSimilarity(normalizedQuery, city.name.toLowerCase());
        const countryScore = calculateSimilarity(normalizedQuery, city.country.toLowerCase()) * 0.7;
        const regionScore = calculateSimilarity(normalizedQuery, city.region.toLowerCase()) * 0.5;

        // Check tag matches
        const tagScore = city.tags.some(tag =>
            calculateSimilarity(normalizedQuery, tag) > 0.7
        ) ? 0.6 : 0;

        // Combined relevance score
        const relevanceScore = Math.max(nameScore, countryScore, regionScore, tagScore);

        // Boost with popularity (70% relevance, 30% popularity)
        const finalScore = relevanceScore * 0.7 + (city.popularityScore / 100) * 0.3;

        return { city, score: finalScore, relevanceScore };
    });

    // Filter and sort
    return scoredCities
        .filter(result => result.score > minScore)
        .sort((a, b) => {
            // Sort by score, then by popularity
            if (Math.abs(a.score - b.score) < 0.05) {
                return b.city.popularityScore - a.city.popularityScore;
            }
            return b.score - a.score;
        })
        .map(result => result.city);
}

/**
 * Get autocomplete suggestions
 * @param {string} query - Search query
 * @param {number} limit - Maximum number of suggestions
 * @returns {Object[]} Array of city suggestions
 */
function getAutocompleteSuggestions(query, limit = 5) {
    if (!query || query.length < 2) {
        return [];
    }

    const results = searchCities(query, { minScore: 0.4 });
    return results.slice(0, limit);
}

/**
 * Debounced search function
 */
const debouncedSearch = debounce((query, callback) => {
    const results = searchCities(query);
    if (callback) callback(results);
}, 300);

// ============================================================================
// Filter System
// ============================================================================

/**
 * Apply filters to city list
 * @param {Object[]} cities - Array of cities
 * @param {Object} filters - Filter criteria
 * @returns {Object[]} Filtered cities
 */
function applyFilters(cities, filters) {
    return cities.filter(city => {
        // Region filter (OR logic)
        if (filters.regions && filters.regions.length > 0) {
            if (!filters.regions.includes(city.region)) return false;
        }

        // Country filter (OR logic)
        if (filters.countries && filters.countries.length > 0) {
            if (!filters.countries.includes(city.country)) return false;
        }

        // Cost index filter (OR logic)
        if (filters.costIndex && filters.costIndex.length > 0) {
            if (!filters.costIndex.includes(city.costIndex)) return false;
        }

        // Popularity filter (OR logic)
        if (filters.popularity && filters.popularity.length > 0) {
            if (!filters.popularity.includes(city.popularity)) return false;
        }

        // Tags filter (OR logic - city must have at least one selected tag)
        if (filters.tags && filters.tags.length > 0) {
            const hasTag = filters.tags.some(tag => city.tags.includes(tag));
            if (!hasTag) return false;
        }

        return true;
    });
}

/**
 * Toggle filter value
 * @param {string} filterType - Type of filter
 * @param {string} value - Filter value
 */
function toggleFilter(filterType, value) {
    const filterArray = SearchState.filters[filterType];
    const index = filterArray.indexOf(value);

    if (index === -1) {
        filterArray.push(value);
    } else {
        filterArray.splice(index, 1);
    }

    // Re-apply filters
    updateFilteredResults();
}

/**
 * Clear all filters
 */
function clearAllFilters() {
    SearchState.filters = {
        regions: [],
        countries: [],
        costIndex: [],
        popularity: [],
        tags: []
    };

    updateFilteredResults();
}

/**
 * Clear specific filter type
 * @param {string} filterType - Type of filter to clear
 */
function clearFilter(filterType) {
    SearchState.filters[filterType] = [];
    updateFilteredResults();
}

/**
 * Update filtered results based on current filters
 */
function updateFilteredResults() {
    const baseResults = SearchState.results.length > 0
        ? SearchState.results
        : CITIES_DATABASE;

    SearchState.filteredResults = applyFilters(baseResults, SearchState.filters);

    // Re-render search results
    if (typeof renderSearchResults === 'function') {
        renderSearchResults();
    }
}

/**
 * Get active filter count
 * @returns {number} Number of active filters
 */
function getActiveFilterCount() {
    return Object.values(SearchState.filters).reduce((sum, arr) => sum + arr.length, 0);
}

// ============================================================================
// Discovery Functions
// ============================================================================

/**
 * Get trending cities
 * @param {number} limit - Maximum number of cities
 * @returns {Object[]} Array of trending cities
 */
function getTrendingCities(limit = 10) {
    return CITIES_DATABASE
        .filter(city => city.popularity === 'trending')
        .sort((a, b) => b.popularityScore - a.popularityScore)
        .slice(0, limit);
}

/**
 * Get popular cities
 * @param {number} limit - Maximum number of cities
 * @returns {Object[]} Array of popular cities
 */
function getPopularCities(limit = 10) {
    return CITIES_DATABASE
        .filter(city => city.popularity === 'popular')
        .sort((a, b) => b.popularityScore - a.popularityScore)
        .slice(0, limit);
}

/**
 * Get budget-friendly cities
 * @param {number} limit - Maximum number of cities
 * @returns {Object[]} Array of budget cities
 */
function getBudgetCities(limit = 10) {
    return CITIES_DATABASE
        .filter(city => city.costIndex === 'budget')
        .sort((a, b) => b.popularityScore - a.popularityScore)
        .slice(0, limit);
}

/**
 * Get hidden gem cities
 * @param {number} limit - Maximum number of cities
 * @returns {Object[]} Array of hidden gem cities
 */
function getHiddenGems(limit = 10) {
    return CITIES_DATABASE
        .filter(city => city.popularity === 'hidden-gem')
        .sort((a, b) => b.popularityScore - a.popularityScore)
        .slice(0, limit);
}

/**
 * Get seasonal destinations based on current month
 * @param {number} month - Month (1-12)
 * @param {number} limit - Maximum number of cities
 * @returns {Object[]} Array of seasonal cities
 */
function getSeasonalDestinations(month = new Date().getMonth() + 1, limit = 10) {
    // Simple logic: recommend based on hemisphere and season
    const summerMonths = [6, 7, 8]; // Jun-Aug
    const winterMonths = [12, 1, 2]; // Dec-Feb

    let preferredTags = [];

    if (summerMonths.includes(month)) {
        preferredTags = ['beach', 'nature'];
    } else if (winterMonths.includes(month)) {
        preferredTags = ['culture', 'food', 'history'];
    } else {
        preferredTags = ['culture', 'adventure'];
    }

    return CITIES_DATABASE
        .filter(city => city.tags.some(tag => preferredTags.includes(tag)))
        .sort((a, b) => b.popularityScore - a.popularityScore)
        .slice(0, limit);
}

/**
 * Get cities by specific tag
 * @param {string} tag - Tag name
 * @param {number} limit - Maximum number of cities
 * @returns {Object[]} Array of cities with tag
 */
function getCitiesByTagSearch(tag, limit = 10) {
    return CITIES_DATABASE
        .filter(city => city.tags.includes(tag))
        .sort((a, b) => b.popularityScore - a.popularityScore)
        .slice(0, limit);
}

/**
 * Get similar cities based on tags
 * @param {Object} city - Reference city
 * @param {number} limit - Maximum number of cities
 * @returns {Object[]} Array of similar cities
 */
function getSimilarCities(city, limit = 5) {
    return CITIES_DATABASE
        .filter(c => c.id !== city.id)
        .map(c => {
            // Calculate similarity based on shared tags
            const sharedTags = c.tags.filter(tag => city.tags.includes(tag)).length;
            const regionMatch = c.region === city.region ? 1 : 0;
            const costMatch = c.costIndex === city.costIndex ? 1 : 0;

            const score = sharedTags * 2 + regionMatch + costMatch;
            return { city: c, score };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map(result => result.city);
}

// ============================================================================
// Search History
// ============================================================================

/**
 * Save search to history
 * @param {string} query - Search query
 */
function saveSearchHistory(query) {
    if (!query || query.trim().length === 0) return;

    const history = loadFromStorage('itinerary_search_history') || [];

    // Remove if already exists
    const filtered = history.filter(q => q.toLowerCase() !== query.toLowerCase());

    // Add to beginning
    filtered.unshift(query);

    // Keep only last 10
    const trimmed = filtered.slice(0, 10);

    saveToStorage('itinerary_search_history', trimmed);
    SearchState.searchHistory = trimmed;
}

/**
 * Get search history
 * @returns {string[]} Array of recent searches
 */
function getSearchHistory() {
    if (SearchState.searchHistory.length === 0) {
        SearchState.searchHistory = loadFromStorage('itinerary_search_history') || [];
    }
    return SearchState.searchHistory;
}

/**
 * Clear search history
 */
function clearSearchHistory() {
    removeFromStorage('itinerary_search_history');
    SearchState.searchHistory = [];
}

// ============================================================================
// Search Actions
// ============================================================================

/**
 * Perform search
 * @param {string} query - Search query
 */
function performSearch(query) {
    SearchState.query = query;
    SearchState.isLoading = true;
    SearchState.hasSearched = true;

    // Update UI
    if (typeof updateSearchUI === 'function') {
        updateSearchUI();
    }

    // Perform search
    const results = searchCities(query);

    SearchState.results = results;
    SearchState.isLoading = false;

    // Apply filters
    updateFilteredResults();

    // Save to history
    if (query.trim().length > 0) {
        saveSearchHistory(query);
    }
}

/**
 * Select city from search results
 * @param {string} cityId - City ID
 */
function selectCityFromSearch(cityId) {
    const city = CITIES_DATABASE.find(c => c.id === cityId);
    if (!city) return;

    SearchState.selectedCity = city;

    // Pre-fill add city form
    if (typeof prefillCityForm === 'function') {
        prefillCityForm(city);
    }
}

/**
 * Reset search state
 */
function resetSearch() {
    SearchState.query = '';
    SearchState.results = [];
    SearchState.filteredResults = [];
    SearchState.hasSearched = false;
    SearchState.selectedCity = null;
}

// ============================================================================
// Quick Search Helpers
// ============================================================================

/**
 * Quick search by region
 * @param {string} region - Region name
 */
function quickSearchByRegion(region) {
    clearAllFilters();
    SearchState.filters.regions = [region];
    SearchState.results = CITIES_DATABASE;
    updateFilteredResults();
}

/**
 * Quick search by tag
 * @param {string} tag - Tag name
 */
function quickSearchByTag(tag) {
    clearAllFilters();
    SearchState.filters.tags = [tag];
    SearchState.results = CITIES_DATABASE;
    updateFilteredResults();
}

/**
 * Quick search by cost
 * @param {string} costIndex - Cost index
 */
function quickSearchByCost(costIndex) {
    clearAllFilters();
    SearchState.filters.costIndex = [costIndex];
    SearchState.results = CITIES_DATABASE;
    updateFilteredResults();
}

// ============================================================================
// Initialize Search
// ============================================================================

/**
 * Initialize search system
 */
function initializeSearch() {
    // Load search history
    SearchState.searchHistory = loadFromStorage('itinerary_search_history') || [];

    console.log('Search system initialized');
    console.log(`${CITIES_DATABASE.length} cities available`);
}

// Auto-initialize
if (typeof CITIES_DATABASE !== 'undefined') {
    initializeSearch();
}
