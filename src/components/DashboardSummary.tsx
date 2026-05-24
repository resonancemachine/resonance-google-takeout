import React from 'react';
import { ParsedSearch } from '@/lib/types';

interface DashboardSummaryProps {
  searches: ParsedSearch[];
}

export default function DashboardSummary({ searches }: DashboardSummaryProps) {
  if (searches.length === 0) return null;

  // Calculate date range
  let earliest = searches[0].date;
  let latest = searches[0].date;

  for (const search of searches) {
    if (search.date < earliest) earliest = search.date;
    if (search.date > latest) latest = search.date;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm flex flex-col">
        <span className="text-sm text-gray-500 mb-1">Total Queries</span>
        <span className="text-2xl font-semibold text-teal-600">{searches.length.toLocaleString()}</span>
      </div>
      <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm flex flex-col">
        <span className="text-sm text-gray-500 mb-1">Earliest Search</span>
        <span className="text-lg font-medium text-gray-800">{earliest.toLocaleDateString()}</span>
      </div>
      <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm flex flex-col">
        <span className="text-sm text-gray-500 mb-1">Latest Search</span>
        <span className="text-lg font-medium text-gray-800">{latest.toLocaleDateString()}</span>
      </div>
    </div>
  );
}
