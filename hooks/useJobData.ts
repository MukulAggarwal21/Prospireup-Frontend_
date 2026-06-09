/**
 * useJobData — Custom hooks for job data management
 *
 * Handles all data fetching, caching, loading states, and error handling
 * for the job module. Uses the same useAsyncData pattern as useFreelanceData.
 */

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
    fetchJobStats,
    fetchJobOverview,
    fetchJobApplicationChart,
    fetchJobPipeline,
    fetchJobInterviews,
    fetchJobNotifications,
    fetchJobSnapshot,
    fetchJobRecentApplications,
} from '@/services/job.service';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type FetchFn = (params?: any) => Promise<{ success: boolean; data: any; meta?: any }>;

/**
 * Generic data fetcher with loading/error state management
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const useAsyncData = (fetchFn: FetchFn, params: any = null, enabled = true) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const mountedRef = useRef(true);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const execute = useCallback(async (overrideParams?: any) => {
        if (!mountedRef.current) return;
        setLoading(true);
        setError(null);
        try {
            const callParams = overrideParams || params || undefined;
            const result = await fetchFn(callParams);
            if (mountedRef.current) {
                setData(result.data);
                setLoading(false);
            }
        } catch (err: unknown) {
            if (mountedRef.current) {
                setError(err instanceof Error ? err.message : 'An error occurred');
                setLoading(false);
            }
        }
    }, [fetchFn, params]);

    useEffect(() => {
        mountedRef.current = true;
        if (enabled) execute();
        return () => {
            mountedRef.current = false;
        };
    }, [enabled]); // eslint-disable-line react-hooks/exhaustive-deps

    return { data, loading, error, refetch: execute };
};

/** ----------------- HOOKS ----------------- **/

/**
 * Hook for the main Job Dashboard page
 * Fetches: stats, overview, applicationChart, pipeline, interviews
 */
export const useJobDashboard = () => {
    const stats = useAsyncData(fetchJobStats);
    const overview = useAsyncData(fetchJobOverview);
    const applicationChart = useAsyncData(fetchJobApplicationChart);
    const pipeline = useAsyncData(fetchJobPipeline);
    const interviews = useAsyncData(fetchJobInterviews);

    const isLoading = useMemo(
        () => stats.loading || overview.loading || applicationChart.loading || pipeline.loading || interviews.loading,
        [stats.loading, overview.loading, applicationChart.loading, pipeline.loading, interviews.loading]
    );

    const hasError = useMemo(
        () => stats.error || overview.error || applicationChart.error || pipeline.error || interviews.error,
        [stats.error, overview.error, applicationChart.error, pipeline.error, interviews.error]
    );

    return {
        stats: stats.data,
        overview: overview.data,
        applicationChart: applicationChart.data,
        pipeline: pipeline.data,
        interviews: interviews.data,
        isLoading,
        hasError,
        refetchAll: useCallback(() => {
            stats.refetch();
            overview.refetch();
            applicationChart.refetch();
            pipeline.refetch();
            interviews.refetch();
        }, [stats.refetch, overview.refetch, applicationChart.refetch, pipeline.refetch, interviews.refetch]),
    };
};

/**
 * Hook for the Job Right Panel
 * Fetches: notifications, snapshot, recentApplications
 */
export const useJobRightPanel = () => {
    const notifications = useAsyncData(fetchJobNotifications);
    const snapshot = useAsyncData(fetchJobSnapshot);
    const recentApplications = useAsyncData(fetchJobRecentApplications);

    const isLoading = useMemo(
        () => notifications.loading || snapshot.loading || recentApplications.loading,
        [notifications.loading, snapshot.loading, recentApplications.loading]
    );

    return {
        notifications: notifications.data,
        snapshot: snapshot.data,
        recentApplications: recentApplications.data,
        isLoading,
    };
};
