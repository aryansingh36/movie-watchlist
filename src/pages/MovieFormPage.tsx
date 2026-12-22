import { Link, useNavigate, useParams } from 'react-router-dom';
import { EmptyState, ErrorMessage, Spinner } from '../components/Feedback';
import { MovieForm } from '../components/MovieForm';
import { PageHeader } from '../components/PageHeader';
import { useMovies } from '../hooks/useMovies';
import { useMovieStore } from '../store/movieStore';
import { useToastStore } from '../store/toastStore';
import { emptyMovieForm, toMovieInput, type MovieFormValues } from '../utils/validation';

/** Used for both /movies/new and /movies/:id/edit. */
export default function MovieFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movies, isLoading, isError, retry } = useMovies();
  const addMovie = useMovieStore((s) => s.addMovie);
  const updateMovie = useMovieStore((s) => s.updateMovie);
  const showToast = useToastStore((s) => s.show);
  const movie = movies.find((m) => m.id === id);

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorMessage message="We could not load your movies." onRetry={() => void retry()} />;
  if (id && !movie)
    return (
      <EmptyState title="Movie not found">
        <Link to="/movies">Back to movies</Link>
      </EmptyState>
    );

  const initialValues: MovieFormValues = movie
    ? { ...movie, year: String(movie.year), runtime: String(movie.runtime), rating: movie.rating?.toString() ?? '' }
    : emptyMovieForm;

  const save = async (values: MovieFormValues) => {
    const input = toMovieInput(values);
    if (id) await updateMovie(id, input);
    else await addMovie(input);
    showToast(`Saved “${input.title}”.`);
    navigate('/movies');
  };

  return (
    <>
      <PageHeader title={movie ? 'Edit movie' : 'Add movie'} />
      <MovieForm key={id ?? 'new'} initialValues={initialValues} submitLabel={movie ? 'Save changes' : 'Add movie'} onSubmit={save} />
    </>
  );
}
