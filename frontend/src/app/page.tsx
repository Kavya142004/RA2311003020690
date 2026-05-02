'use client';

import { useState, useMemo, useEffect } from 'react';
import { useNotificationStore, NotificationType } from '@/store/useNotificationStore';
import { NotificationCard } from '@/components/NotificationCard';
import { NotificationForm } from '@/components/NotificationForm';
import { FilterBar } from '@/components/FilterBar';
import { ToastContainer } from '@/components/ToastContainer';
import { Bell, BellRing } from 'lucide-react';

export default function Home() {
  const { notifications, markAllAsRead, clearAll, addNotification } = useNotificationStore();
  const [filter, setFilter] = useState<NotificationType | 'all'>('all');

  // Simulation: Add a random notification occasionally for demo purposes
  useEffect(() => {
    const timer = setTimeout(() => {
      addNotification({
        title: 'New Simulated Alert',
        message: 'This is a simulated real-time notification.',
        type: 'info',
      });
    }, 15000); // 15 seconds after load
    return () => clearTimeout(timer);
  }, [addNotification]);

  const filteredNotifications = useMemo(() => {
    if (filter === 'all') return notifications;
    return notifications.filter((n) => n.type === filter);
  }, [notifications, filter]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/20">
              <BellRing className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-500 border-2 border-white dark:border-slate-900"></span>
                </span>
              )}
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">
              Notifly
            </h1>
          </div>
          <div className="text-sm font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full">
            {unreadCount} unread
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Notifications List */}
          <div className="lg:col-span-8 order-2 lg:order-1">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="p-4 sm:p-6 pb-0">
                <h2 className="text-lg font-semibold flex items-center gap-2 mb-2">
                  <Bell className="w-5 h-5 text-indigo-500" />
                  Your Notifications
                </h2>
                <FilterBar
                  currentFilter={filter}
                  onFilterChange={setFilter}
                  onMarkAllRead={markAllAsRead}
                  onClearAll={clearAll}
                />
              </div>

              <div className="p-4 sm:p-6 pt-0">
                {filteredNotifications.length > 0 ? (
                  <div className="space-y-3">
                    {filteredNotifications.map((notification) => (
                      <NotificationCard key={notification.id} notification={notification} />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                      <Bell className="w-8 h-8 text-slate-400 dark:text-slate-500" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">No notifications yet</h3>
                    <p className="text-slate-500 dark:text-slate-400 max-w-sm">
                      {filter === 'all' 
                        ? "When you get notifications, they'll show up here."
                        : `You have no ${filter} notifications right now.`}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Controls & Forms */}
          <div className="lg:col-span-4 order-1 lg:order-2 space-y-6">
            <NotificationForm />
            
            <div className="bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-500/20">
              <h3 className="font-semibold text-lg mb-2">Real-time Simulation</h3>
              <p className="text-indigo-100 text-sm mb-4">
                This dashboard uses Zustand for state management and local simulating real-time events. Try adding a new notification above to see the Toast pop up!
              </p>
            </div>
          </div>

        </div>
      </div>
      
      <ToastContainer />
    </main>
  );
}
