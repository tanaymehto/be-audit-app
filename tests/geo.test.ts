import assert from 'node:assert/strict';
import { test } from 'node:test';
import { siteLocations } from '../content/content.ts';
import { directionsUrl, distanceBetween, formatDistance } from '../src/lib/geo.ts';

const [plant, guestHouse] = siteLocations;

test('distance matches a known value', () => {
  // One degree of latitude is about 111.2 km.
  const d = distanceBetween({ latitude: 24, longitude: 82 }, { latitude: 25, longitude: 82 });
  assert.ok(Math.abs(d - 111195) < 10);
  assert.equal(distanceBetween(plant, plant), 0);
});

test('the plant and guest house are a few kilometres apart', () => {
  const d = distanceBetween(plant, guestHouse);
  assert.ok(d > 2000 && d < 2600, String(d));
});

test('distances read naturally', () => {
  assert.equal(formatDistance(344), '340 m');
  assert.equal(formatDistance(2304), '2.3 km');
  assert.equal(formatDistance(812345), '812 km');
});

test('directions go to the selected place and start from the live location', () => {
  const url = new URL(directionsUrl(guestHouse));
  assert.equal(url.searchParams.get('destination'), '24.1136169,82.6872598');
  assert.equal(url.searchParams.has('origin'), false);
});
