/**
 * useFreelanceData — Custom hooks for freelance data management
 *
 * Handles all data fetching, caching, loading states, and error handling
 * for the freelance module. Uses memoization to prevent unnecessary re-renders.
 */

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
    fetchFreelanceStats,
    fetchFreelanceOverview,
    fetchPipeline,
    fetchExpenses,
    fetchMilestones,
    fetchNotifications,
    fetchRecentApplications,
    fetchActivities,
    fetchActiveProjects,
    fetchPostedWorks,
    fetchCompletedWorks,
    fetchOngoingWorks,
} from '@/services/freelance.service';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type FetchFn = (params?: any) => Promise<{ success: boolean; data: any; meta?: any }>;

/**
 * Generic data fetcher with loading/error state management
 */
const useAsyncData = (fetchFn: FetchFn, params: any = null, enabled = true) => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const mountedRef = useRef(true);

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

export const useFreelanceDashboard = () => {
    const stats = useAsyncData(fetchFreelanceStats);
    const overview = useAsyncData(fetchFreelanceOverview);
    const pipeline = useAsyncData(fetchPipeline);
    const expenses = useAsyncData(fetchExpenses);
    const milestones = useAsyncData(fetchMilestones);

    const isLoading = useMemo(
        () => stats.loading || overview.loading || pipeline.loading || expenses.loading || milestones.loading,
        [stats.loading, overview.loading, pipeline.loading, expenses.loading, milestones.loading]
    );

    const hasError = useMemo(
        () => stats.error || overview.error || pipeline.error || expenses.error || milestones.error,
        [stats.error, overview.error, pipeline.error, expenses.error, milestones.error]
    );

    return {
        stats: stats.data,
        overview: overview.data,
        pipeline: pipeline.data,
        expenses: expenses.data,
        milestones: milestones.data,
        isLoading,
        hasError,
        refetchAll: useCallback(() => {
            stats.refetch();
            overview.refetch();
            pipeline.refetch();
            expenses.refetch();
            milestones.refetch();
        }, [stats.refetch, overview.refetch, pipeline.refetch, expenses.refetch, milestones.refetch]),
    };
};

export const useFreelanceRightPanel = () => {
    const notifications = useAsyncData(fetchNotifications);
    const applications = useAsyncData(fetchRecentApplications);
    const activities = useAsyncData(fetchActivities);

    const isLoading = useMemo(
        () => notifications.loading || applications.loading || activities.loading,
        [notifications.loading, applications.loading, activities.loading]
    );

    return {
        notifications: notifications.data,
        applications: applications.data,
        activities: activities.data,
        isLoading,
    };
};

export const useActiveProjects = (params?: any) => useAsyncData(fetchActiveProjects, params);
export const usePostedWorks = (params?: any) => useAsyncData(fetchPostedWorks, params);
export const useCompletedWorks = (params?: any) => useAsyncData(fetchCompletedWorks, params);
export const useOngoingWorks = (params?: any) => useAsyncData(fetchOngoingWorks, params);