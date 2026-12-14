// Unit tests for src/lib/autofillMerge.ts (Dec 2026 brief, item 7:
// re-autofill) and the Nationality parsing (item 8).
// Run with:  npm run test:parser   (plain Node ≥ 22.6 — types are stripped natively)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { planAutofill, applyAutofill } from '../src/lib/autofillMerge.ts';
import { parseBookingText } from '../src/lib/bookingParser.ts';
import { toCountry } from '../src/lib/countries.ts';

const NOW = new Date(2026, 10, 14, 12, 0, 0);
const CUR = ['SAR', 'AED', 'KWD'];
const EMPTY = {
    customer_name: '', customer_phone: '', customer_email: '', nationality: '', service_type: '',
    pickup_location: '', dropoff_location: '', travel_date: '', travel_time: '', passengers_count: 1,
    quote_amount: '', special_notes: '', car_type: '', currency: 'SAR',
};

/**
 * Simulates the page: the form, and which keys auto-fill wrote. `edits`
 * are typed by hand (they leave the auto-filled set, as editNewBooking does).
 */
function session() {
    let form = { ...EMPTY };
    let filled = new Set();
    return {
        get form() { return form; },
        get filled() { return filled; },
        paste(text, { replace = false } = {}) {
            const plan = planAutofill(form, parseBookingText(text, NOW).fields, filled, CUR);
            const keys = replace ? [...plan.updates, ...plan.conflicts] : plan.updates;
            form = applyAutofill(form, plan, keys);
            filled = new Set([...filled, ...keys]);
            return { plan, keys };
        },
        type(key, value) {
            form = { ...form, [key]: value };
            filled.delete(key);
        },
    };
}

const MSG = `Name: Ahmed Ali
Phone: 0501234567
Pickup: Riyadh Airport
Drop-off: Bahrain
Date: 15/11
Time: 3pm
Passengers: 4
Vehicle: GMC Yukon
Price: 450 SAR`;

test('first paste fills every empty field', () => {
    const s = session();
    const { plan, keys } = s.paste(MSG);
    assert.deepEqual(plan.conflicts, []);
    assert.equal(s.form.customer_name, 'Ahmed Ali');
    assert.equal(s.form.dropoff_location, 'Bahrain');
    assert.equal(s.form.passengers_count, '4');
    assert.ok(keys.includes('customer_phone') && keys.includes('quote_amount'));
});

test('same text pasted again: nothing changes, nothing to confirm', () => {
    const s = session();
    s.paste(MSG);
    const before = { ...s.form };
    const { plan, keys } = s.paste(MSG);
    assert.deepEqual(keys, []);
    assert.deepEqual(plan.conflicts, []);
    assert.ok(plan.unchanged.length >= 8);
    assert.deepEqual(s.form, before);
});

test('changed text: auto-filled fields are updated (the bug: they used to stay)', () => {
    const s = session();
    s.paste(MSG);
    const { plan, keys } = s.paste(MSG.replace('Bahrain', 'Dammam').replace('Passengers: 4', 'Passengers: 6').replace('3pm', '5pm'));
    assert.deepEqual(plan.conflicts, []);
    assert.deepEqual([...keys].sort(), ['dropoff_location', 'passengers_count', 'travel_time']);
    assert.equal(s.form.dropoff_location, 'Dammam');
    assert.equal(s.form.passengers_count, '6');
    assert.equal(s.form.travel_time, '17:00');
    assert.equal(s.form.customer_name, 'Ahmed Ali');
});

test('changed text over a field edited by hand: a conflict, replaced only with consent', () => {
    const s = session();
    s.paste(MSG);
    s.type('dropoff_location', 'Al Khobar Corniche');
    const changed = MSG.replace('Bahrain', 'Manama').replace('Passengers: 4', 'Passengers: 5');

    const keep = session();
    keep.paste(MSG);
    keep.type('dropoff_location', 'Al Khobar Corniche');
    const kept = keep.paste(changed);
    assert.deepEqual(kept.plan.conflicts, ['dropoff_location']);
    assert.deepEqual(kept.keys, ['passengers_count']);
    assert.equal(keep.form.dropoff_location, 'Al Khobar Corniche', '"Keep mine" keeps the typed value');
    assert.equal(keep.form.passengers_count, '5', 'auto-filled field still updated');

    const rep = s.paste(changed, { replace: true });
    assert.deepEqual(rep.plan.conflicts, ['dropoff_location']);
    assert.equal(s.form.dropoff_location, 'Manama', '"Replace" writes the message value');
    assert.ok(s.filled.has('dropoff_location'), 'and the field counts as auto-filled again');
});

test('a value typed into an empty field before any paste is protected too', () => {
    const s = session();
    s.type('customer_name', 'Mr Ahmed');
    const { plan } = s.paste(MSG);
    assert.deepEqual(plan.conflicts, ['customer_name']);
    assert.equal(s.form.customer_name, 'Mr Ahmed');
});

test('partial text: only the fields it mentions change; the rest are kept, never cleared', () => {
    const s = session();
    s.paste(MSG);
    const { plan, keys } = s.paste('Drop-off: Doha\nTime: 9am');
    assert.deepEqual(plan.conflicts, []);
    assert.deepEqual([...keys].sort(), ['dropoff_location', 'travel_time']);
    assert.equal(s.form.dropoff_location, 'Doha');
    assert.equal(s.form.travel_time, '09:00');
    assert.equal(s.form.customer_phone, '+966501234567');
    assert.equal(s.form.travel_date, '2026-11-15');
    assert.equal(s.form.car_type, 'GMC Yukon');
});

test('a price in another currency goes to the notes, not the amount', () => {
    const s = session();
    const { plan } = s.paste('Name: Sara\nPrice: 120 BHD');
    assert.equal(s.form.quote_amount, '');
    assert.match(String(s.form.special_notes), /120 BHD/);
    assert.equal(plan.notes.length, 1);
});

test('nationality: parsed from "Nationality:" in English and Arabic, mapped to the list', () => {
    assert.equal(parseBookingText('Name: Ali\nNationality: Pakistani', NOW).fields.nationality, 'Pakistani');
    assert.equal(parseBookingText('الاسم: علي\nالجنسية: سعودي', NOW).fields.nationality, 'سعودي');
    assert.equal(parseBookingText('Name: Ali\nNationality: Pakistani', NOW).fields.customer_name, 'Ali');
    assert.equal(toCountry('Pakistani'), 'Pakistan');
    assert.equal(toCountry('سعودي'), 'Saudi Arabia');
    assert.equal(toCountry('KSA'), 'Saudi Arabia');
    assert.equal(toCountry('united kingdom'), 'United Kingdom');
    assert.equal(toCountry('Cote d’Ivoire'), "Côte d'Ivoire");
    assert.equal(toCountry('Narnia'), null);
});
