'use client';

import { NotificationType } from '@/store/useNotificationStore';
import { cn } from '@/lib/utils';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, ListFilter } from 'lucide-react';

interface FilterBarProps {
  currentFilter: NotificationType | 'all';
  onFilterChange: (filter: NotificationType | 'all') => void;
  onMarkAllRead: () => void;
  onClearAll: () => void;
}

const filters: { value: NotificationType | 'all'; label: string; icon?: any }[] = [
  { value: 'all', label: 'All', icon: ListFilter },
  { value: 'info', label: 'Info', icon: Info },
  { value: 'success', label: 'Success', icon: CheckCircle2 },
  { value: 'warning', label: 'Warning', icon: AlertTriangle },
  { value: 'error', label: 'Error', icon: AlertCircle },
];

export function FilterBar({ currentFilter, onFilterChange, onMarkAllRead, onClearAll }: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4 mb-6 border-b border-slate-200 dark:border-slate-800">
      <div className="flex flex-wrap items-center gap-2">
        {filters.map((f) => {
          const Icon = f.icon;
          const isActive = currentFilter === f.value;
          return (
            <button
              key={f.value}
              onClick={() => onFilterChange(f.value)}
              className={cn(
                'flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all',
                isActive
                  ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              )}
            >
              {Icon && <Icon className="w-4 h-4" />}
              {f.label}
            </button>
          );
        })}
      </div>
      
      <div className="flex items-center gap-3 w-full sm:w-auto">
        <button
          onClick={onMarkAllRead}
          className="text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
        >
          Mark all as read
        </button>
        <div className="w-px h-4 bg-slate-300 dark:bg-slate-700" />
        <button
          onClick={onClearAll}
          className="text-sm font-medium text-slate-600 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 transition-colors"
        >
          Clear all
        </button>
      </div>
    </div>
  );
}
