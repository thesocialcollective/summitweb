import { useState, useEffect, useRef, useCallback } from 'react';
import blynkService from '../services/blynkService';
import { POLLING_INTERVAL, STALE_DATA_RETRY, MAX_CONSECUTIVE_FAILURES } from '../config/appConfig';

const cache = new Map();

export function useBlynkData(email, options = {}) {
  const {
    machineId = null,
    pollInterval = POLLING_INTERVAL,
    enabled = true,
  } = options;

  const cacheKey = `${email}:${machineId || 'all'}`;
  const [data, setData] = useState(cache.get(cacheKey) || null);
  const [isLoading, setIsLoading] = useState(!cache.has(cacheKey));
  const [isError, setIsError] = useState(false);
  const [isStale, setIsStale] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const failureCount = useRef(0);
  const intervalRef = useRef(null);

  const fetchData = useCallback(async () => {
    if (!email) return;

    try {
      let result;
      if (machineId) {
        // Confirm the machine belongs to this client
        const { CLIENT_MACHINES } = await import('../config/clientMachines');
        const machines = CLIENT_MACHINES[email] || [];
        const machine = machines.find((m) => m.id === machineId);
        if (!machine) {
          setIsError(true);
          return;
        }
        result = await blynkService.getComprehensiveMachineData(machineId);
      } else {
        result = await blynkService.getIndividualMachineData(email);
      }

      if (result) {
        cache.set(cacheKey, result);
        setData(result);
        setIsError(false);
        setIsStale(false);
        setLastUpdated(new Date());
        failureCount.current = 0;
      } else {
        throw new Error('No data returned');
      }
    } catch (err) {
      console.error('useBlynkData fetch error:', err);
      failureCount.current += 1;
      setIsError(true);

      if (cache.has(cacheKey)) {
        setIsStale(true);
      }

      if (failureCount.current >= MAX_CONSECUTIVE_FAILURES) {
        setIsStale(true);
      }
    } finally {
      setIsLoading(false);
    }
  }, [email, machineId, cacheKey]);

  const refetch = useCallback(() => {
    setIsLoading(true);
    fetchData();
  }, [fetchData]);

  // Initial fetch + polling
  useEffect(() => {
    if (!enabled || !email) return;

    fetchData();

    const interval = isError ? STALE_DATA_RETRY : pollInterval;
    intervalRef.current = setInterval(fetchData, interval);

    return () => clearInterval(intervalRef.current);
  }, [enabled, email, fetchData, pollInterval, isError]);

  // Pause polling when tab hidden
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        clearInterval(intervalRef.current);
      } else if (enabled && email) {
        fetchData();
        intervalRef.current = setInterval(fetchData, pollInterval);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [enabled, email, fetchData, pollInterval]);

  return { data, isLoading, isError, isStale, lastUpdated, refetch };
}
