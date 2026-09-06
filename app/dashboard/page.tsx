'use client';

/**
 * @file app/dashboard/page.tsx
 * @description Dashboard root page.
 *
 * Routing logic:
 *   RECRUITER      → stays here — DashboardMain in layout.tsx renders the existing recruiter UI
 *   All other roles → redirected to /home/<role> (separate layout, no recruiter chrome)
 *   Not logged in  → redirected to / (homepage)
 *   Loading        → minimal spinner
 */

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/providers/auth-provider';
import { ROLE_DASHBOARD_PATH } from '@/features/auth/constants/auth.constants';
import type { UserRole } from '@/features/auth/types/auth.types';

export default function DashboardRootPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated || !user) {
      router.replace('/');
      return;
    }

    const role = user.role as UserRole;

    // RECRUITER stays on /dashboard — the existing DashboardMain in layout.tsx handles it
    if (role === 'RECRUITER') return;

    // All other roles → their dedicated /home/<role> page (bypasses recruiter layout)
    const targetPath = ROLE_DASHBOARD_PATH[role];
    if (targetPath) {
      router.replace(targetPath);
    }
  }, [isLoading, isAuthenticated, user, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full min-h-screen">
        <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // RECRUITER: render nothing — DashboardMain from layout.tsx occupies this space
  return <div />;
}
