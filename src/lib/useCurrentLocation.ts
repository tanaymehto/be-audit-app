import * as Location from 'expo-location';
import { useCallback, useEffect, useState } from 'react';
import type { Point } from './geo';

export type LocationState =
  | { status: 'finding' | 'denied' | 'unavailable' }
  | { status: 'found'; point: Point; accuracy: number | null };

const TIMEOUT_MS = 15000;

async function locate(): Promise<LocationState> {
  const permission = await Location.requestForegroundPermissionsAsync();
  if (!permission.granted) return { status: 'denied' };
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<null>((resolve) => {
    timer = setTimeout(() => resolve(null), TIMEOUT_MS);
  });
  const current = Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High }).catch(() => null);
  const fix = await Promise.race([current, timeout]);
  clearTimeout(timer);
  // Indoors GPS can be slow, so fall back to a position from the last few minutes.
  const position = fix ?? (await Location.getLastKnownPositionAsync({ maxAge: 5 * 60 * 1000 }));
  if (!position) return { status: 'unavailable' };
  const { latitude, longitude, accuracy } = position.coords;
  return { status: 'found', point: { latitude, longitude }, accuracy };
}

export function useCurrentLocation() {
  const [state, setState] = useState<LocationState>({ status: 'finding' });
  const refresh = useCallback(async () => {
    setState({ status: 'finding' });
    setState(await locate().catch((): LocationState => ({ status: 'unavailable' })));
  }, []);
  useEffect(() => {
    refresh();
  }, [refresh]);
  return { state, refresh };
}
