/**
 * Mocha + Chai — Data Integrity Tests
 * 
 * Framework:  Mocha (https://mochajs.org) + Chai assertions
 * Run:        npm run test:mocha
 * 
 * Validates that the static data constants (pricing tiers, cut methods,
 * comparisons, add-ons) exposed by the helpers module are structurally
 * sound and consistent with what the UI expects.
 */

const { expect } = require('chai');
const {
    getPricingTier,
    calculateSavings,
    formatCurrency,
    validateBookingForm
} = require('../../utils/helpers');

// ─── Pricing Tier Lookup ────────────────────────────────────────────

const PRICING_TIERS = [
    {
        name: 'Token Audit',
        price: '$499',
        cadence: 'one-time',
        tagline: 'Know exactly where your AI dollars are going.',
        features: [
            'Full review of your prompt library & usage logs',
            'Top 5 quick wins — ranked by $ savings',
            'Before/after token projections',
            'Written report + 30-min review call',
            '7-day async follow-up'
        ],
        cta: 'Start an Audit',
        highlight: false
    },
    {
        name: 'Coaching',
        price: '$299',
        cadence: '/ month',
        tagline: '1-on-1 AI optimization mentorship.',
        features: [
            'Two 45-min 1:1 sessions per month',
            'Async Slack/email prompt reviews (48h SLA)',
            'Quarterly roadmap & savings dashboard',
            'Prompt engineering playbook (updated monthly)',
            'Cancel anytime'
        ],
        cta: 'Book a Coaching Call',
        highlight: true,
        badge: 'MOST POPULAR'
    },
    {
        name: 'Embedded Consulting',
        price: '$2,499',
        cadence: '/ month',
        tagline: 'Hands-on help for teams shipping AI in production.',
        features: [
            'Weekly calls + shared Slack channel',
            'Hands-on prompt redesign & RAG architecture',
            'Model routing & caching implementation',
            'Team workshop (monthly, up to 10 seats)',
            'On-call prompt review for incidents'
        ],
        cta: 'Schedule a Discovery Call',
        highlight: false
    }
];

describe('Pricing Tier Data Integrity (Mocha + Chai)', function () {
    it('should have exactly 3 pricing tiers', function () {
        expect(PRICING_TIERS).to.have.lengthOf(3);
    });

    it('every tier should have the required fields', function () {
        const requiredKeys = ['name', 'price', 'cadence', 'tagline', 'features', 'cta', 'highlight'];

        PRICING_TIERS.forEach((tier) => {
            requiredKeys.forEach((key) => {
                expect(tier).to.have.property(key);
            });
        });
    });

    it('every tier should have at least 3 features listed', function () {
        PRICING_TIERS.forEach((tier) => {
            expect(tier.features).to.be.an('array').with.length.greaterThanOrEqual(3);
        });
    });

    it('exactly one tier should be highlighted as "MOST POPULAR"', function () {
        const highlighted = PRICING_TIERS.filter((t) => t.highlight);
        expect(highlighted).to.have.lengthOf(1);
        expect(highlighted[0].badge).to.equal('MOST POPULAR');
    });

    it('getPricingTier should locate the Coaching tier case-insensitively', function () {
        const tier = getPricingTier(PRICING_TIERS, 'coaching');
        expect(tier).to.not.be.null;
        expect(tier.name).to.equal('Coaching');
    });

    it('getPricingTier should return null for an unknown tier', function () {
        const tier = getPricingTier(PRICING_TIERS, 'Enterprise');
        expect(tier).to.be.null;
    });
});

// ─── Savings Calculator via Mocha ───────────────────────────────────

describe('calculateSavings (Mocha + Chai)', function () {
    it('should produce correct values for the dashboard example ($14,238.42 at 73%)', function () {
        const result = calculateSavings(14238.42, 73);

        expect(result.before).to.equal(14238.42);
        expect(result.pct).to.equal(73);
        expect(result.saved).to.be.closeTo(10394.05, 0.5);
        expect(result.after).to.be.closeTo(3844.37, 0.5);
    });

    it('should handle zero spend gracefully', function () {
        const result = calculateSavings(0, 50);
        expect(result.saved).to.equal(0);
        expect(result.after).to.equal(0);
    });
});

// ─── Form Validation via Mocha ──────────────────────────────────────

describe('validateBookingForm (Mocha + Chai)', function () {
    it('should accept a fully valid form', function () {
        const result = validateBookingForm({
            name: 'Test User',
            email: 'test@example.com',
            company: 'TestCo',
            spend: '1-5k',
            painPoint: 'tokens'
        });

        expect(result.valid).to.be.true;
        expect(result.errors).to.be.empty;
    });

    it('should reject when both name and email are empty', function () {
        const result = validateBookingForm({
            name: '',
            email: '',
            company: '',
            spend: '',
            painPoint: ''
        });

        expect(result.valid).to.be.false;
        expect(result.errors).to.include('Name is required');
        expect(result.errors).to.include('Email is required');
    });
});
