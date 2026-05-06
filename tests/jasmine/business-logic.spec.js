/**
 * Jasmine — Business Logic Spec
 * 
 * Framework:  Jasmine (https://jasmine.github.io)
 * Run:        npm run test:jasmine
 * 
 * Validates core business logic: savings calculations, form
 * validation edge cases, tab helpers, and currency formatting.
 */

const {
    validateBookingForm,
    calculateSavings,
    getValidTabs,
    isValidTab,
    formatCurrency,
    getPricingTier
} = require('../../utils/helpers');

// ─── Savings Calculations ───────────────────────────────────────────

describe('calculateSavings (Jasmine)', function () {
    it('should match the dashboard hero numbers', function () {
        const result = calculateSavings(14238.42, 73);
        expect(result.before).toBe(14238.42);
        expect(result.saved).toBeCloseTo(10394.05, 0);
        expect(result.after).toBeCloseTo(3844.37, 0);
    });

    it('should return zeroes when spend is zero', function () {
        const result = calculateSavings(0, 50);
        expect(result.saved).toBe(0);
        expect(result.after).toBe(0);
    });

    it('should throw for negative spend', function () {
        expect(function () { calculateSavings(-500, 10); }).toThrowError(/non-negative/);
    });

    it('should throw for percentage > 100', function () {
        expect(function () { calculateSavings(1000, 200); }).toThrowError(/between 0 and 100/);
    });
});

// ─── Form Validation Edge Cases ─────────────────────────────────────

describe('validateBookingForm (Jasmine)', function () {
    it('should pass with minimal valid fields', function () {
        const r = validateBookingForm({ name: 'A', email: 'a@b.c', company: '', spend: '', painPoint: '' });
        expect(r.valid).toBe(true);
    });

    it('should fail with whitespace-only name', function () {
        const r = validateBookingForm({ name: '   ', email: 'a@b.c', company: '', spend: '', painPoint: '' });
        expect(r.valid).toBe(false);
        expect(r.errors).toContain('Name is required');
    });

    it('should collect multiple errors simultaneously', function () {
        const r = validateBookingForm({ name: '', email: '', company: '', spend: 'nope', painPoint: '' });
        expect(r.errors.length).toBeGreaterThanOrEqual(2);
    });
});

// ─── Navigation Tabs ────────────────────────────────────────────────

describe('Tab Helpers (Jasmine)', function () {
    it('should list exactly 5 tabs', function () {
        expect(getValidTabs().length).toBe(5);
    });

    it('should validate known tabs', function () {
        expect(isValidTab('home')).toBe(true);
        expect(isValidTab('pricing')).toBe(true);
    });

    it('should reject unknown tabs', function () {
        expect(isValidTab('admin')).toBe(false);
        expect(isValidTab(undefined)).toBe(false);
    });
});

// ─── Currency Formatting ────────────────────────────────────────────

describe('formatCurrency (Jasmine)', function () {
    it('should format large numbers with commas', function () {
        expect(formatCurrency(14238.42)).toBe('$14,238.42');
    });

    it('should format zero as $0.00', function () {
        expect(formatCurrency(0)).toBe('$0.00');
    });

    it('should throw on NaN', function () {
        expect(function () { formatCurrency(NaN); }).toThrowError(/valid number/);
    });
});
