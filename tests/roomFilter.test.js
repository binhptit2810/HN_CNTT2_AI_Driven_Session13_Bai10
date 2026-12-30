import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {filterRoomsByCapacity, parseMinCapacity} from '../src/roomFilter.js';

const sampleRooms = [
  {id: 1, name: 'Phòng Sen', capacity: 6},
  {id: 2, name: 'Phòng Trúc', capacity: 10},
  {id: 3, name: 'Phòng Mai', capacity: 20},
];

describe('roomFilter helpers', () => {
  it('returns null minCapacity and no error for empty or whitespace input', () => {
    assert.deepEqual(parseMinCapacity(''), {minCapacity: null, error: ''});
    assert.deepEqual(parseMinCapacity('   '), {minCapacity: null, error: ''});
    assert.equal(filterRoomsByCapacity(sampleRooms, null).length, 3);
  });

  it('filters rooms by valid positive integer capacity', () => {
    assert.deepEqual(parseMinCapacity(' 8 '), {minCapacity: 8, error: ''});
    const filtered = filterRoomsByCapacity(sampleRooms, 8);
    assert.deepEqual(
      filtered.map((r) => r.name),
      ['Phòng Trúc', 'Phòng Mai'],
    );
  });

  it('rejects negative numbers, zero, letters, decimals, hex, and Infinity', () => {
    for (const invalid of ['-5', '-0', '0', 'abc', '3.5', '0x8', '1e2', 'Infinity']) {
      const result = parseMinCapacity(invalid);
      assert.equal(result.minCapacity, null);
      assert.ok(result.error.length > 0, `Expected error for "${invalid}"`);
    }
  });

  it('returns empty array when no room meets the requested capacity', () => {
    const {minCapacity, error} = parseMinCapacity('50');
    assert.equal(minCapacity, 50);
    assert.equal(error, '');
    assert.deepEqual(filterRoomsByCapacity(sampleRooms, minCapacity), []);
  });
});
