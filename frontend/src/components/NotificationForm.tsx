'use client';

import { useState } from 'react';
import { NotificationType, useNotificationStore } from '@/store/useNotificationStore';
import { BellPlus, CheckCircle2, AlertCircle, AlertTriangle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

const types: { value: NotificationType; label: string; icon: any; color: string }[] = [
  { value: 'info', label: 'Info', icon: Info, color: 'text-blue-500' },
  { value: 'success', label: 'Success', icon: CheckCircle2, color: 'text-green-500' },
  { value: 'warning', label: 'Warning', icon: AlertTriangle, color: 'text-amber-500' },
  { value: 'error', label: 'Error', icon: AlertCircle, color: 'text-red-500' },
];

export function NotificationForm() {
  const addNotification = useNotificationStore((state) => state.addNotification);
  const [isOpen, setIsOpen] = useState(false);
  
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [type, setType] = useState<NotificationType>('info');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) return;

    addNotification({
      title,
      message,
      type,
    });

    setTitle('');
    setMessage('');
    setIsOpen(false);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl text-indigo-600 dark:text-indigo-400">
            <BellPlus className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Create Notification</h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., System Maintenance"
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
            required
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Message
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Detailed description..."
            rows={3}
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm resize-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
            Type
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {types.map((t) => {
              const Icon = t.icon;
              const isSelected = type === t.value;
              return (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setType(t.value)}
                  className={cn(
                    'flex items-center justify-center gap-2 py-2 px-3 rounded-lg border text-sm font-medium transition-all',
                    isSelected 
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300' 
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                  )}
                >
                  <Icon className={cn('w-4 h-4', isSelected ? t.color : 'text-slate-400')} />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          disabled={!title || !message}
          className="w-full py-2.5 mt-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium shadow-sm shadow-indigo-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
        >
          Send Notification
        </button>
      </form>
    </div>
  );
}
