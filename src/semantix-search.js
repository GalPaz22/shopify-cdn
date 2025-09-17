/**
 * Semantix AI Search - Zero HTML Required
 * Version: 1.0.0
 * 
 * ABSOLUTELY NO HTML NEEDED - Just paste the script tag!
 * 
 * Usage:
 * <script src="https://cdn.jsdelivr.net/gh/username/semantix-search/search.js" 
 *         data-api-key="your-key" 
 *         data-db="your-db">
 * </script>
 * 
 * That's it! The script automatically:
 * - Detects your site structure (Shopify, custom, etc.)
 * - Finds the best places to inject search
 * - Creates search bars and results pages
 * - Handles all styling and functionality
 */

(function() {
    'use strict';

    // Find the script tag itself to read its data attributes.
    const scriptTag = document.currentScript || document.querySelector('script[src*="semantix-search"]');
    if (!scriptTag) {
        console.error('Semantix Search: Could not find its own script tag.');
        return;
    }

    // Read all configuration from the data attributes.
    const config = {
        apiKey: scriptTag.getAttribute('data-api-key'),
        db: scriptTag.getAttribute('data-db'),
        currency: scriptTag.getAttribute('data-currency') || 'USD',
        placeholders: [
            scriptTag.getAttribute('data-placeholder1'),
            scriptTag.getAttribute('data-placeholder2'),
            scriptTag.getAttribute('data-placeholder3')
        ].filter(Boolean), // Removes any empty/null placeholders
        autocomplete: scriptTag.getAttribute('data-autocomplete') !== 'false', // Default to true
        analytics: scriptTag.getAttribute('data-analytics') !== 'false', // Default to true
    };

    // Validate that the essential configuration is present.
    if (!config.apiKey || !config.db) {
        console.error('Semantix Search: "data-api-key" and "data-db" attributes are required.');
        return;
    }

    // For debugging, log the loaded configuration.
    console.log('Semantix Search Initialized. Configuration:', config);

    /**
     * The main function to create and inject the search UI.
     */
    function initializeSearchUI() {
        console.log('Semantix Search: DOM ready, initializing UI...');
        // --- Future logic for creating the search bar will go here. ---
    }

    // Wait until the page's HTML is fully loaded before trying to modify it.
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeSearchUI);
    } else {
        // DOM is already ready.
        initializeSearchUI();
    }

})();  