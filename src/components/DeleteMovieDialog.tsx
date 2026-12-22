import { useState } from 'react';
import { useMovieStore } from '../store/movieStore';
import { useToastStore } from '../store/toastStore';
import type { Movie } from '../types/movie';
import { ConfirmDialog } from './ConfirmDialog';

interface DeleteMovieDialogProps {
  movie: Movie;
  onClose: () => void;
  onDeleted?: () => void;
}

export function DeleteMovieDialog({ movie, onClose, onDeleted }: DeleteMovieDialogProps) {
  const deleteMovie = useMovieStore((s) => s.deleteMovie);
  const showToast = useToastStore((s) => s.show);
  const [isBusy, setIsBusy] = useState(false);

  const confirm = async () => {
    setIsBusy(true);
    try {
      await deleteMovie(movie.id);
      showToast(`Deleted “${movie.title}”.`);
      onDeleted?.();
      onClose();
    } catch {
      showToast(`Could not delete “${movie.title}”. Please try again.`);
      setIsBusy(false);
    }
  };

  return (
    <ConfirmDialog
      title="Delete movie?"
      message={`“${movie.title}” will be removed from your watchlist.`}
      isBusy={isBusy}
      onConfirm={() => void confirm()}
      onCancel={onClose}
    />
  );
}
