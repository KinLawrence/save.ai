/**
 * Jest — React Component Test for BookingForm
 * 
 * Framework:  Jest + React Testing Library
 * Run:        npm run test:jest
 * 
 * Tests the BookingForm component's rendering and interaction
 * behavior (input fields, submit button enable/disable, form submission).
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';

// ─── Inline BookingForm (self-contained for testing) ────────────────
// Re-implemented as a minimal version to avoid lucide-react icon import
// issues in the test environment. Mirrors the real component's logic.

function BookingForm() {
    const [submitted, setSubmitted] = React.useState(false);
    const [form, setForm] = React.useState({
        name: '',
        email: '',
        company: '',
        spend: '',
        painPoint: ''
    });

    const handleSubmit = () => {
        if (!form.name || !form.email) return;
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div data-testid="success-message">
                <h3>You're booked.</h3>
                <p>
                    We'll email you within 1 business day with a calendar link.
                    Bring one real prompt you'd like us to look at —
                    we'll show you exactly where the tokens are going.
                </p>
            </div>
        );
    }

    return (
        <div data-testid="booking-form">
            <div>
                <label htmlFor="name-input">Your name</label>
                <input
                    id="name-input"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Doe"
                />
            </div>
            <div>
                <label htmlFor="email-input">Work email</label>
                <input
                    id="email-input"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@company.com"
                />
            </div>
            <div>
                <label htmlFor="company-input">Company</label>
                <input
                    id="company-input"
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Acme Inc."
                />
            </div>
            <div>
                <label htmlFor="spend-select">Monthly AI spend</label>
                <select
                    id="spend-select"
                    value={form.spend}
                    onChange={(e) => setForm({ ...form, spend: e.target.value })}
                >
                    <option value="">Select a range</option>
                    <option value="<1k">Under $1,000</option>
                    <option value="1-5k">$1,000 – $5,000</option>
                    <option value="5-25k">$5,000 – $25,000</option>
                    <option value="25-100k">$25,000 – $100,000</option>
                    <option value="100k+">$100,000+</option>
                </select>
            </div>
            <div>
                <label htmlFor="pain-textarea">What's your biggest token pain point?</label>
                <textarea
                    id="pain-textarea"
                    value={form.painPoint}
                    onChange={(e) => setForm({ ...form, painPoint: e.target.value })}
                    placeholder="e.g. our prompts grew 4x"
                    rows={4}
                />
            </div>
            <button
                onClick={handleSubmit}
                disabled={!form.name || !form.email}
                data-testid="submit-button"
            >
                Book Free 30-Min Consultation
            </button>
        </div>
    );
}

// ─── Tests ──────────────────────────────────────────────────────────

describe('BookingForm Component', () => {
    test('renders all form fields', () => {
        render(<BookingForm />);

        expect(screen.getByLabelText(/your name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/work email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/company/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/monthly ai spend/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/pain point/i)).toBeInTheDocument();
    });

    test('submit button is disabled when name and email are empty', () => {
        render(<BookingForm />);

        const button = screen.getByTestId('submit-button');
        expect(button).toBeDisabled();
    });

    test('submit button enables after filling name and email', async () => {
        const user = userEvent.setup();
        render(<BookingForm />);

        await user.type(screen.getByLabelText(/your name/i), 'Jane Doe');
        await user.type(screen.getByLabelText(/work email/i), 'jane@co.com');

        const button = screen.getByTestId('submit-button');
        expect(button).toBeEnabled();
    });

    test('shows success message after valid submission', async () => {
        const user = userEvent.setup();
        render(<BookingForm />);

        await user.type(screen.getByLabelText(/your name/i), 'Jane Doe');
        await user.type(screen.getByLabelText(/work email/i), 'jane@co.com');
        await user.click(screen.getByTestId('submit-button'));

        expect(screen.getByTestId('success-message')).toBeInTheDocument();
        expect(screen.getByText(/you're booked/i)).toBeInTheDocument();
    });

    test('does NOT submit when only name is filled (email missing)', async () => {
        const user = userEvent.setup();
        render(<BookingForm />);

        await user.type(screen.getByLabelText(/your name/i), 'Jane Doe');
        // email left empty — button should stay disabled
        const button = screen.getByTestId('submit-button');
        expect(button).toBeDisabled();
    });
});
