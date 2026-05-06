/**
 * Cypress — Component / UI Test for BookingForm
 * 
 * Framework:  Cypress (https://www.cypress.io)
 * Run:        npx cypress run --component
 */

import React, { useState } from 'react';

function BookingForm() {
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', company: '', spend: '', painPoint: '' });
    const handleSubmit = () => { if (!form.name || !form.email) return; setSubmitted(true); };

    if (submitted) {
        return (<div data-testid="success-message"><h3>You're booked.</h3></div>);
    }

    return (
        <form data-testid="booking-form" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
            <label>Your name<input data-testid="input-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
            <label>Work email<input data-testid="input-email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
            <label>Company<input data-testid="input-company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} /></label>
            <label>Monthly AI spend
                <select data-testid="select-spend" value={form.spend} onChange={(e) => setForm({ ...form, spend: e.target.value })}>
                    <option value="">Select</option><option value="<1k">Under $1k</option><option value="1-5k">$1-5k</option>
                    <option value="5-25k">$5-25k</option><option value="25-100k">$25-100k</option><option value="100k+">$100k+</option>
                </select>
            </label>
            <button type="submit" data-testid="submit-btn" disabled={!form.name || !form.email}>Book Free Consultation</button>
        </form>
    );
}

describe('BookingForm — Cypress Component Test', () => {
    beforeEach(() => { cy.mount(<BookingForm />); });

    it('renders the form with all inputs', () => {
        cy.get('[data-testid="booking-form"]').should('exist');
        cy.get('[data-testid="input-name"]').should('be.visible');
        cy.get('[data-testid="input-email"]').should('be.visible');
    });

    it('disables submit when fields are empty', () => {
        cy.get('[data-testid="submit-btn"]').should('be.disabled');
    });

    it('enables submit after name and email are entered', () => {
        cy.get('[data-testid="input-name"]').type('Jane Doe');
        cy.get('[data-testid="input-email"]').type('jane@co.com');
        cy.get('[data-testid="submit-btn"]').should('not.be.disabled');
    });

    it('shows success message after valid submission', () => {
        cy.get('[data-testid="input-name"]').type('Jane Doe');
        cy.get('[data-testid="input-email"]').type('jane@co.com');
        cy.get('[data-testid="submit-btn"]').click();
        cy.get('[data-testid="success-message"]').should('be.visible');
        cy.contains("You're booked.").should('exist');
    });
});
