// The caret button and the checkable button group selectors exist in the built CSS.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { DIST, fail, rulesOf } from './helpers.mjs';

const rules = rulesOf(readFileSync(path.join(DIST, 'wovenui-kit.css'), 'utf8'));
const has = (part) => rules.some((r) => r.includes(part));
const failures = [];
for (const part of [
    '.wu-btn.caret::after',
    '.wu-btn.caret:empty',
    '.wu-btn.caret.sm:empty',
    '.wu-btn.caret.lg:empty',
    '[popover]:popover-open',
    ':has(> input:checked',
    '[aria-pressed=true]',
]) {
    if (!has(part)) failures.push(`missing selector ${part}`);
}
const pressed = rules.some((r) => r.includes('[aria-pressed=true]') && r.includes('> input:checked') && r.includes('linear-gradient(') && r.includes('8%'));
if (!pressed) failures.push('aria-pressed and :checked do not share one pressed fill');
if (!rules.some((r) => r.includes(':where([aria-pressed], :has(> input))') && r.includes('text-muted'))) failures.push('unpressed toggles are not muted');
if (!rules.some((r) => /wu-btn-group:not\(\.vertical\) ?> ?\.wu-btn ?~/.test(r))) failures.push('buttons in a group do not share one line');
fail('caret and checkable group', failures);
