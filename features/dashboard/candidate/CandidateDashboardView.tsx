'use client';

/**
 * @file CandidateDashboardView.tsx
 * @description Candidate Overview Dashboard View.
 * Located in `features/dashboard/candidate/` under the dashboard domain.
 * Serves as the main Overview container ready to receive detailed backend fields and widgets.
 */

import React from 'react';

export function CandidateDashboardView() {
  return (
    <div className="w-full min-h-[400px] flex flex-col items-center justify-center p-8 text-center bg-white  border border-dashed border-slate-200">
      <div className="max-w-md mx-auto space-y-3">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-lg shadow-sm">
          📊
        </div>
        <h3 className="text-base font-bold text-slate-800">
          Candidate Dashboard Overview
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          The portal shell, header, 6s image carousel, search bar, and navigation tabs are fully loaded and operational. Overview widgets and analytics will be plugged in with exact backend fields in the next step.
        </p>
      </div>
    </div>
  );
}
