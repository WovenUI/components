// The stacked table: below sm each row is a card; the label shows only there.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { DIST, fail, rulesOf } from './helpers.mjs';

const rules = rulesOf(readFileSync(path.join(DIST, 'wovenui-kit.css'), 'utf8'));
const small = (r) => /media \(max-width: 639\.98px\)/.test(r);
const failures = [];
const expect = (label, test) => {
    if (!rules.some(test)) failures.push(label);
};

expect(
    'label hidden outside stacked rows',
    (r) =>
        !small(r) &&
        r.includes('| .wu-table .wu-table-label {') &&
        r.includes('display:none')
);
expect(
    'label shown in stacked rows below sm',
    (r) =>
        small(r) &&
        r.includes('.wu-table.stacked .wu-table-label {') &&
        r.includes('display:block')
);
expect(
    'header hidden below sm',
    (r) =>
        small(r) &&
        r.includes('.wu-table.stacked > thead {') &&
        r.includes('display:none')
);
expect(
    'row is a card below sm',
    (r) =>
        small(r) &&
        r.includes('.wu-table.stacked > tbody > tr {') &&
        r.includes('display:flex') &&
        r.includes('--wu-kit-shadow-card')
);
expect(
    'cell is a full-width line below sm',
    (r) =>
        small(r) &&
        r.includes('.wu-table.stacked > tbody > tr > * {') &&
        r.includes('flex:1 1 100%')
);
expect(
    'first cell other than the checkbox is the title',
    (r) =>
        small(r) &&
        r.includes(':nth-child(1 of :not(.wu-table-select))') &&
        r.includes('font-weight-semibold')
);
expect(
    'checkbox cell moves to the front',
    (r) =>
        small(r) &&
        r.includes('> tr > .wu-table-select {') &&
        r.includes('order:-2')
);
expect(
    'actions cell moves to the first line',
    (r) =>
        small(r) &&
        r.includes('> tr > :has(.wu-table-actions) {') &&
        r.includes('order:-1')
);
expect(
    'empty cell hidden',
    (r) =>
        small(r) && r.includes('> tr > :empty {') && r.includes('display:none')
);
expect(
    'cell with only the empty marker hidden',
    (r) =>
        small(r) &&
        r.includes(
            '> tr > :has(> .wu-table-empty):not(:has(> :not(.wu-table-label, .wu-table-empty)))'
        ) &&
        r.includes('display:none')
);
expect(
    'empty marker is muted',
    (r) =>
        r.includes('| .wu-table .wu-table-empty {') && r.includes('text-muted')
);
expect(
    'scroll region lets the cards show',
    (r) =>
        small(r) &&
        r.includes('.wu-table-scroll:has(> .wu-table.stacked)') &&
        r.includes('overflow:visible')
);
expect(
    'actions part lays its buttons in a row',
    (r) =>
        r.includes('| .wu-table .wu-table-actions {') &&
        r.includes('display:flex')
);
if (rules.some((r) => !small(r) && r.includes('.wu-table.stacked')))
    failures.push('stacked rules apply above sm');

fail('stacked table', failures);
