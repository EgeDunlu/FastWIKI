import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

const MovieDetail = () => {
  const { id } = useParams(); // URL'den film ID'sini alıyoruz
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovieDetail = async () => {
      try {
        // Belirli bir filmin tüm detaylarını çekiyoruz
        const response = await api.get(`/movie/${id}`);
        setMovie(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Detay Hatası:", err);
        setError("Failed to load movie details.");
        setLoading(false);
      }
    };

    fetchMovieDetail();
  }, [id]);

  if (loading) return <div className="pt-32 text-center text-2xl text-white animate-pulse">Warming up engines...</div>;
  if (error) return <div className="pt-32 text-center text-xl text-red-500">{error}</div>;
  if (!movie) return null;

  const backdropUrl = movie.backdrop_path 
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}` 
    : '';
  const posterUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <div className="pt-24 pb-10 min-h-screen">
      {/* Geri Dön Butonu */}
      <Link to="/movies" className="inline-block mb-6 text-gray-400 hover:text-white transition-colors">
        &larr; Back to Movies
      </Link>

      <div className="relative rounded-2xl overflow-hidden bg-black/50 border border-white/10 backdrop-blur-md">
        {/* Arka Plan Afişi (Silik) */}
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        ></div>
        
        {/* İçerik */}
        <div className="relative flex flex-col md:flex-row gap-8 p-8 z-10">
          <img 
            src={posterUrl} 
            alt={movie.title} 
            className="w-full md:w-1/3 rounded-xl shadow-2xl border border-white/20"
          />
          <div className="flex-1 text-white">
            <h1 className="text-4xl md:text-5xl font-black mb-2">{movie.title}</h1>
            <p className="text-gray-400 text-lg mb-6 italic">{movie.tagline}</p>
            
            <div className="flex gap-4 mb-6">
              <span className="bg-red-600 px-3 py-1 rounded-md font-bold text-sm">
                IMDB: {movie.vote_average.toFixed(1)}
              </span>
              <span className="bg-white/20 px-3 py-1 rounded-md font-medium text-sm">
                {movie.release_date.split('-')[0]}
              </span>
              <span className="bg-white/20 px-3 py-1 rounded-md font-medium text-sm">
                {movie.runtime} Dk
              </span>
            </div>

            <h3 className="text-2xl font-bold mb-3 border-b border-white/20 pb-2">Overview</h3>
            <p className="text-gray-300 leading-relaxed text-lg mb-6">
              {movie.overview ? movie.overview : "No overview available for this movie."}
            </p>

            <h3 className="text-xl font-bold mb-3">Genres</h3>
            <div className="flex flex-wrap gap-2">
              {movie.genres.map(genre => (
                <span key={genre.id} className="border border-gray-500 text-gray-300 px-3 py-1 rounded-full text-sm">
                  {genre.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;