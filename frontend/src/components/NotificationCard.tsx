import { AppNotification, useNotificationStore } from '@/store/useNotificationStore';
import { cn } from '@/lib/utils';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X, Check } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const typeConfig = {
  success: {
    icon: CheckCircle2,
    colors: 'bg-green-500/10 text-green-700 border-green-200 dark:bg-green-500/20 dark:text-green-400 dark:border-green-500/30',
    iconColor: 'text-green-500 dark:text-green-400',
  },
  error: {
    icon: AlertCircle,
    colors: 'bg-red-500/10 text-red-700 border-red-200 dark:bg-red-500/20 dark:text-red-400 dark:border-red-500/30',
    iconColor: 'text-red-500 dark:text-red-400',
  },
  warning: {
    icon: AlertTriangle,
    colors: 'bg-amber-500/10 text-amber-800 border-amber-200 dark:bg-amber-500/20 dark:text-amber-400 dark:border-amber-500/30',
    iconColor: 'text-amber-500 dark:text-amber-400',
  },
  info: {
    icon: Info,
    colors: 'bg-blue-500/10 text-blue-700 border-blue-200 dark:bg-blue-500/20 dark:text-blue-400 dark:border-blue-500/30',
    iconColor: 'text-blue-500 dark:text-blue-400',
  },
};

interface NotificationCardProps {
  notification: AppNotification;
}

export function NotificationCard({ notification }: NotificationCardProps) {
  const { markAsRead, deleteNotification } = useNotificationStore();
  const config = typeConfig[notification.type];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        'group relative flex items-start gap-4 p-4 rounded-xl border transition-all duration-300',
        notification.read ? 'opacity-70 bg-white/50 dark:bg-slate-900/50 grayscale-[0.3]' : 'bg-white dark:bg-slate-900 shadow-sm hover:shadow-md',
        notification.read ? 'border-slate-200 dark:border-slate-800' : config.colors.split(' ')[2] // default to generic border if read, else specific
      )}
    >
      <div className={cn('p-2 rounded-full shrink-0', notification.read ? 'bg-slate-100 dark:bg-slate-800' : config.colors.split(' ')[0])}>
        <Icon className={cn('w-5 h-5', notification.read ? 'text-slate-400' : config.iconColor)} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <h4 className={cn('font-semibold truncate', notification.read ? 'text-slate-600 dark:text-slate-400' : 'text-slate-900 dark:text-white')}>
            {notification.title}
          </h4>
          <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
            {formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}
          </span>
        </div>
        <p className={cn('text-sm line-clamp-2', notification.read ? 'text-slate-500 dark:text-slate-500' : 'text-slate-600 dark:text-slate-300')}>
          {notification.message}
        </p>
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {!notification.read && (
          <button
            onClick={() => markAsRead(notification.id)}
            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/20 rounded-lg transition-colors"
            title="Mark as read"
          >
            <Check className="w-4 h-4" />
          </button>
        )}
        <button
          onClick={() => deleteNotification(notification.id)}
          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/20 rounded-lg transition-colors"
          title="Delete"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      
      {!notification.read && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-500 rounded-r-full" />
      )}
    </div>
  );
}
