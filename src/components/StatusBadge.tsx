import { STATUS_LABELS, type WatchStatus } from '../types/movie';

export function StatusBadge({ status }: { status: WatchStatus }) {
  return <span className={`badge badge-${status}`}>{STATUS_LABELS[status]}</span>;
}
