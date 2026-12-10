import test from 'node:test';
import assert from 'node:assert/strict';
import { fullScreenFor } from '../docs/deck-open.mjs';

const shortcuts = [
  ['f', {}, 'toggle'],
  ['l', { ctrlKey: true }, 'toggle'],
  ['l', { metaKey: true }, 'toggle'],
  ['F5', {}, 'enter'],
  ['F5', { shiftKey: true }, 'enter'],
  ['Enter', { metaKey: true }, 'enter'],
  ['Enter', { metaKey: true, shiftKey: true }, 'enter'],
  ['p', { metaKey: true, altKey: true }, 'enter'],
];

for (const [key, modifiers, action] of shortcuts) {
  test(`full screen: ${JSON.stringify({ key, ...modifiers })}`, () => {
    const event = { key, ...modifiers };
    assert.equal(fullScreenFor(event), action);
    assert.equal(fullScreenFor({ ...event, key: key.toUpperCase() }), action);
    assert.equal(fullScreenFor({ ...event, defaultPrevented: true }), null);
    assert.equal(fullScreenFor({ ...event, isComposing: true }), null);
    assert.equal(fullScreenFor({ ...event, target: { isContentEditable: true } }), null);
    assert.equal(fullScreenFor({ ...event, target: { closest: () => ({}) } }), null);
  });
}

test('leave native browser shortcuts and unrelated modifier combinations alone', () => {
  for (const event of [
    { key: 'F11' },
    { key: 'f', ctrlKey: true, metaKey: true },
    { key: 'f', ctrlKey: true },
    { key: 'f', metaKey: true },
    { key: 'l' },
    { key: 'l', ctrlKey: true, metaKey: true },
    { key: 'l', ctrlKey: true, shiftKey: true },
    { key: 'l', metaKey: true, altKey: true },
    { key: 'F5', ctrlKey: true },
    { key: 'F5', metaKey: true },
    { key: 'F5', altKey: true },
    { key: 'Enter' },
    { key: 'Enter', ctrlKey: true },
    { key: 'p', metaKey: true },
  ]) assert.equal(fullScreenFor(event), null, JSON.stringify(event));
});
