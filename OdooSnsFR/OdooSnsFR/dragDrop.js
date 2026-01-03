/**
 * Drag and Drop Functionality for City Reordering
 * Implements HTML5 Drag & Drop API with visual feedback
 */

// ============================================================================
// Drag State
// ============================================================================

const DragState = {
    draggedElement: null,
    draggedCityId: null,
    draggedIndex: null,
    dropTargetIndex: null,
    placeholder: null
};

// ============================================================================
// Initialize Drag & Drop
// ============================================================================

/**
 * Make city cards draggable
 * @param {HTMLElement} cityCard - City card element
 * @param {string} cityId - City ID
 * @param {number} index - City index
 */
function makeCityDraggable(cityCard, cityId, index) {
    cityCard.setAttribute('draggable', 'true');
    cityCard.dataset.cityId = cityId;
    cityCard.dataset.index = index;

    // Drag start
    cityCard.addEventListener('dragstart', handleDragStart);

    // Drag end
    cityCard.addEventListener('dragend', handleDragEnd);

    // Drag over (for drop target)
    cityCard.addEventListener('dragover', handleDragOver);

    // Drag enter
    cityCard.addEventListener('dragenter', handleDragEnter);

    // Drag leave
    cityCard.addEventListener('dragleave', handleDragLeave);

    // Drop
    cityCard.addEventListener('drop', handleDrop);
}

// ============================================================================
// Drag Event Handlers
// ============================================================================

/**
 * Handle drag start
 * @param {DragEvent} e - Drag event
 */
function handleDragStart(e) {
    DragState.draggedElement = e.currentTarget;
    DragState.draggedCityId = e.currentTarget.dataset.cityId;
    DragState.draggedIndex = parseInt(e.currentTarget.dataset.index);

    // Set drag data
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', e.currentTarget.innerHTML);

    // Add dragging class
    e.currentTarget.classList.add('dragging');

    // Create placeholder
    createPlaceholder();

    // Add visual feedback to all cards
    document.querySelectorAll('.city-card').forEach(card => {
        if (card !== e.currentTarget) {
            card.classList.add('drag-active');
        }
    });
}

/**
 * Handle drag end
 * @param {DragEvent} e - Drag event
 */
function handleDragEnd(e) {
    // Remove dragging class
    e.currentTarget.classList.remove('dragging');

    // Remove drag-active class from all cards
    document.querySelectorAll('.city-card').forEach(card => {
        card.classList.remove('drag-active', 'drag-over');
    });

    // Remove placeholder
    removePlaceholder();

    // Reset drag state
    DragState.draggedElement = null;
    DragState.draggedCityId = null;
    DragState.draggedIndex = null;
    DragState.dropTargetIndex = null;
}

/**
 * Handle drag over
 * @param {DragEvent} e - Drag event
 */
function handleDragOver(e) {
    if (e.preventDefault) {
        e.preventDefault(); // Allows drop
    }

    e.dataTransfer.dropEffect = 'move';

    return false;
}

/**
 * Handle drag enter
 * @param {DragEvent} e - Drag event
 */
function handleDragEnter(e) {
    const target = e.currentTarget;

    // Don't add class to dragged element
    if (target === DragState.draggedElement) return;

    target.classList.add('drag-over');

    // Update drop target index
    DragState.dropTargetIndex = parseInt(target.dataset.index);

    // Move placeholder
    updatePlaceholder(target);
}

/**
 * Handle drag leave
 * @param {DragEvent} e - Drag event
 */
function handleDragLeave(e) {
    e.currentTarget.classList.remove('drag-over');
}

/**
 * Handle drop
 * @param {DragEvent} e - Drag event
 */
function handleDrop(e) {
    if (e.stopPropagation) {
        e.stopPropagation(); // Stops some browsers from redirecting
    }

    const dropTarget = e.currentTarget;
    const dropIndex = parseInt(dropTarget.dataset.index);

    // Don't do anything if dropped on self
    if (DragState.draggedIndex === dropIndex) {
        return false;
    }

    // Perform reorder
    reorderCity(DragState.draggedCityId, dropIndex);

    return false;
}

// ============================================================================
// Placeholder Management
// ============================================================================

/**
 * Create drag placeholder
 */
function createPlaceholder() {
    if (!DragState.draggedElement) return;

    const placeholder = document.createElement('div');
    placeholder.className = 'city-card-placeholder';
    placeholder.style.height = DragState.draggedElement.offsetHeight + 'px';

    DragState.placeholder = placeholder;

    // Insert placeholder after dragged element
    DragState.draggedElement.parentNode.insertBefore(
        placeholder,
        DragState.draggedElement.nextSibling
    );
}

/**
 * Update placeholder position
 * @param {HTMLElement} target - Drop target element
 */
function updatePlaceholder(target) {
    if (!DragState.placeholder || !target) return;

    const targetIndex = parseInt(target.dataset.index);
    const draggedIndex = DragState.draggedIndex;

    // Determine where to place placeholder
    if (targetIndex < draggedIndex) {
        // Moving up - place before target
        target.parentNode.insertBefore(DragState.placeholder, target);
    } else {
        // Moving down - place after target
        target.parentNode.insertBefore(DragState.placeholder, target.nextSibling);
    }
}

/**
 * Remove placeholder
 */
function removePlaceholder() {
    if (DragState.placeholder && DragState.placeholder.parentNode) {
        DragState.placeholder.parentNode.removeChild(DragState.placeholder);
    }
    DragState.placeholder = null;
}

// ============================================================================
// Touch Support (Basic)
// ============================================================================

/**
 * Add touch support for mobile devices
 * @param {HTMLElement} cityCard - City card element
 */
function addTouchSupport(cityCard) {
    let touchStartY = 0;
    let touchCurrentY = 0;

    cityCard.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
        cityCard.classList.add('touch-dragging');
    });

    cityCard.addEventListener('touchmove', (e) => {
        touchCurrentY = e.touches[0].clientY;
        const deltaY = touchCurrentY - touchStartY;

        // Visual feedback
        cityCard.style.transform = `translateY(${deltaY}px)`;
    });

    cityCard.addEventListener('touchend', (e) => {
        cityCard.classList.remove('touch-dragging');
        cityCard.style.transform = '';

        // Determine drop target based on position
        const rect = cityCard.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;

        // Find closest city card
        const allCards = Array.from(document.querySelectorAll('.city-card'));
        let closestCard = null;
        let closestDistance = Infinity;

        allCards.forEach(card => {
            if (card === cityCard) return;

            const cardRect = card.getBoundingClientRect();
            const cardCenterY = cardRect.top + cardRect.height / 2;
            const distance = Math.abs(centerY - cardCenterY);

            if (distance < closestDistance) {
                closestDistance = distance;
                closestCard = card;
            }
        });

        if (closestCard) {
            const dropIndex = parseInt(closestCard.dataset.index);
            const dragIndex = parseInt(cityCard.dataset.index);

            if (dropIndex !== dragIndex) {
                reorderCity(cityCard.dataset.cityId, dropIndex);
            }
        }
    });
}

// ============================================================================
// Keyboard Accessibility
// ============================================================================

/**
 * Add keyboard support for reordering
 * @param {HTMLElement} cityCard - City card element
 * @param {number} index - City index
 */
function addKeyboardSupport(cityCard, index) {
    cityCard.setAttribute('tabindex', '0');
    cityCard.setAttribute('role', 'listitem');
    cityCard.setAttribute('aria-label', `City ${index + 1}. Press space to select, arrow keys to move.`);

    let isSelected = false;

    cityCard.addEventListener('keydown', (e) => {
        const cityId = cityCard.dataset.cityId;
        const currentIndex = parseInt(cityCard.dataset.index);
        const totalCities = document.querySelectorAll('.city-card').length;

        switch (e.key) {
            case ' ':
            case 'Enter':
                e.preventDefault();
                isSelected = !isSelected;
                cityCard.classList.toggle('keyboard-selected', isSelected);
                break;

            case 'ArrowUp':
                if (isSelected && currentIndex > 0) {
                    e.preventDefault();
                    reorderCity(cityId, currentIndex - 1);
                    // Refocus after render
                    setTimeout(() => {
                        const newCard = document.querySelector(`[data-city-id="${cityId}"]`);
                        if (newCard) newCard.focus();
                    }, 100);
                }
                break;

            case 'ArrowDown':
                if (isSelected && currentIndex < totalCities - 1) {
                    e.preventDefault();
                    reorderCity(cityId, currentIndex + 1);
                    // Refocus after render
                    setTimeout(() => {
                        const newCard = document.querySelector(`[data-city-id="${cityId}"]`);
                        if (newCard) newCard.focus();
                    }, 100);
                }
                break;

            case 'Escape':
                if (isSelected) {
                    e.preventDefault();
                    isSelected = false;
                    cityCard.classList.remove('keyboard-selected');
                }
                break;
        }
    });
}

// ============================================================================
// Animation Helpers
// ============================================================================

/**
 * Animate city reorder
 * @param {HTMLElement} container - Cities container
 */
function animateCityReorder(container) {
    const cards = container.querySelectorAll('.city-card');

    // Get initial positions
    const initialPositions = Array.from(cards).map(card => ({
        element: card,
        rect: card.getBoundingClientRect()
    }));

    // Let browser reflow
    requestAnimationFrame(() => {
        // Get final positions
        const finalPositions = Array.from(cards).map(card => ({
            element: card,
            rect: card.getBoundingClientRect()
        }));

        // Animate from initial to final
        initialPositions.forEach((initial, index) => {
            const final = finalPositions[index];
            const deltaY = initial.rect.top - final.rect.top;

            if (deltaY !== 0) {
                final.element.style.transform = `translateY(${deltaY}px)`;
                final.element.style.transition = 'none';

                requestAnimationFrame(() => {
                    final.element.style.transform = '';
                    final.element.style.transition = 'transform 0.3s ease';
                });
            }
        });
    });
}
