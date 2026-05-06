/**
 * Jest — Unit Tests for TokenLean Utility Functions
 * 
 * Framework:  Jest (https://jestjs.io)
 * Run:        npm run test:jest
 * 
 * Tests the pure helper functions: form validation, savings
 * calculation, pricing lookup, tab validation, and currency formatting.
 */

const {
    validateBookingForm,
    calculateSavings,
    getPricingTier,
    getValidTabs,
    isValidTab,
    formatCurrency
} = require('../../utils/helpers');

// ─── Booking Form Validation ────────────────────────────────────────

describe('validateBookingForm', () => {
    test('returns valid when both name and email are provided', () => {
        const result = validateBookingForm({
            name: 'Jane Doe',
            email: 'jane@company.com',
            company: '',
            spend: '',
            painPoint: ''
        });

        expect(result.valid).toBe(true);
        expect(result.errors).toHaveLength(0);
    });

    test('returns errors when name is missing', () => {
        const result = validateBookingForm({
            name: '',
            email: 'jane@company.com',
            company: '',
            spend: '',
            painPoint: ''
        });

        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Name is required');
    });

    test('returns errors when email is missing', () => {
        const result = validateBookingForm({
            name: 'Jane',
            email: '',
            company: '',
            spend: '',
            painPoint: ''
        });

        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Email is required');
    });

    test('rejects malformed email addresses', () => {
        const result = validateBookingForm({
            name: 'Jane',
            email: 'not-an-email',
            company: '',
            spend: '',
            painPoint: ''
        });

        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Email format is invalid');
    });

    test('rejects an invalid spend range', () => {
        const result = validateBookingForm({
            name: 'Jane',
            email: 'jane@co.com',
            company: '',
            spend: 'bazillion',
            painPoint: ''
        });

        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Invalid spend range selected');
    });

    test('accepts a valid spend range', () => {
        const result = validateBookingForm({
            name: 'Jane',
            email: 'jane@co.com',
            company: 'Acme',
            spend: '5-25k',
            painPoint: 'prompts are huge'
        });

        expect(result.valid).toBe(true);
    });
});

// ─── Savings Calculator ─────────────────────────────────────────────

describe('calculateSavings', () => {
    test('calculates correct savings for typical inputs', () => {
        const result = calculateSavings(14238.42, 73);

        expect(result.before).toBe(14238.42);
        expect(result.saved).toBeCloseTo(10394.05, 1);
        expect(result.after).toBeCloseTo(3844.37, 1);
        expect(result.pct).toBe(73);
    });

    test('returns zero savings when reduction is 0%', () => {
        const result = calculateSavings(5000, 0);

        expect(result.saved).toBe(0);
        expect(result.after).toBe(5000);
    });

    test('returns full savings when reduction is 100%', () => {
        const result = calculateSavings(5000, 100);

        expect(result.saved).toBe(5000);
        expect(result.after).toBe(0);
    });

    test('throws on negative spend', () => {
        expect(() => calculateSavings(-100, 50)).toThrow('non-negative');
    });

    test('throws on out-of-range percentage', () => {
        expect(() => calculateSavings(1000, 150)).toThrow('between 0 and 100');
    });
});

// ─── Tab Navigation ─────────────────────────────────────────────────

describe('isValidTab', () => {
    test('recognizes all valid tab names', () => {
        const tabs = getValidTabs();
        tabs.forEach(tab => {
            expect(isValidTab(tab)).toBe(true);
        });
    });

    test('rejects unknown tab names', () => {
        expect(isValidTab('settings')).toBe(false);
        expect(isValidTab('')).toBe(false);
    });
});

// ─── Currency Formatter ─────────────────────────────────────────────

describe('formatCurrency', () => {
    test('formats a typical dollar amount', () => {
        expect(formatCurrency(14238.42)).toBe('$14,238.42');
    });

    test('formats zero', () => {
        expect(formatCurrency(0)).toBe('$0.00');
    });

    test('throws on non-number input', () => {
        expect(() => formatCurrency('abc')).toThrow('valid number');
    });
});
