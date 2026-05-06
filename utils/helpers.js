/**
 * TokenLean Utility Functions
 * 
 * Extracted helper functions from the TokenLean landing page.
 * These encapsulate the business logic that drives the UI.
 */

/**
 * Validates the booking form fields.
 * Returns { valid: boolean, errors: string[] }
 */
function validateBookingForm({ name, email, company, spend, painPoint }) {
    const errors = [];

    if (!name || name.trim().length === 0) {
        errors.push('Name is required');
    }

    if (!email || email.trim().length === 0) {
        errors.push('Email is required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push('Email format is invalid');
    }

    // company, spend, painPoint are optional but we note if spend is out of range
    const validSpendRanges = ['', '<1k', '1-5k', '5-25k', '25-100k', '100k+'];
    if (spend && !validSpendRanges.includes(spend)) {
        errors.push('Invalid spend range selected');
    }

    return { valid: errors.length === 0, errors };
}

/**
 * Calculates estimated monthly savings given a monthly spend and a reduction percentage.
 * @param {number} monthlySpend  - current monthly AI spend in dollars
 * @param {number} reductionPct  - reduction percentage (0-100)
 * @returns {{ before: number, after: number, saved: number, pct: number }}
 */
function calculateSavings(monthlySpend, reductionPct) {
    if (typeof monthlySpend !== 'number' || monthlySpend < 0) {
        throw new Error('monthlySpend must be a non-negative number');
    }
    if (typeof reductionPct !== 'number' || reductionPct < 0 || reductionPct > 100) {
        throw new Error('reductionPct must be between 0 and 100');
    }

    const saved = Math.round((monthlySpend * reductionPct) / 100 * 100) / 100;
    const after = Math.round((monthlySpend - saved) * 100) / 100;

    return {
        before: monthlySpend,
        after,
        saved,
        pct: reductionPct
    };
}

/**
 * Looks up a pricing tier by name (case-insensitive).
 * Returns the tier object or null if not found.
 */
function getPricingTier(tiers, tierName) {
    if (!Array.isArray(tiers) || !tierName) return null;
    return tiers.find(t => t.name.toLowerCase() === tierName.toLowerCase()) || null;
}

/**
 * Returns the list of valid navigation tab names.
 */
function getValidTabs() {
    return ['home', 'methods', 'comparisons', 'pricing', 'book'];
}

/**
 * Checks whether a given tab name is valid.
 */
function isValidTab(tab) {
    return getValidTabs().includes(tab);
}

/**
 * Formats a dollar amount for display (e.g. 14238.42 → "$14,238.42").
 */
function formatCurrency(amount) {
    if (typeof amount !== 'number' || isNaN(amount)) {
        throw new Error('amount must be a valid number');
    }
    return '$' + amount.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// CommonJS exports for broad test-framework compatibility
module.exports = {
    validateBookingForm,
    calculateSavings,
    getPricingTier,
    getValidTabs,
    isValidTab,
    formatCurrency
};
