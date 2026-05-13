import type { AppointmentStatus } from '../../types/appointment';
import { CheckCircle2, Clock, XCircle, RefreshCw } from 'lucide-react';

interface StatusBadgeProps {
  status: AppointmentStatus;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const config = {
    PENDING: {
      color: 'bg-amber-100 text-amber-700 border-amber-200',
      icon: Clock,
      label: 'Pending'
    },
    CONFIRMED: {
      color: 'bg-green-100 text-green-700 border-green-200',
      icon: CheckCircle2,
      label: 'Confirmed'
    },
    RESCHEDULED: {
      color: 'bg-blue-100 text-blue-700 border-blue-200',
      icon: RefreshCw,
      label: 'Rescheduled'
    },
    CANCELLED: {
      color: 'bg-red-100 text-red-700 border-red-200',
      icon: XCircle,
      label: 'Cancelled'
    }
  };

  const { color, icon: Icon, label } = config[status];

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${color}`}>
      <Icon size={12} />
      {label}
    </span>
  );
};
