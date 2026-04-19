import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const imageUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  const releaseYear = movie.release_date ? movie.release_date.split('-')[0] : 'Unknown';

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:scale-105 transition-all duration-300 backdrop-blur-sm group">
      <div className="relative aspect-[2/3] overflow-hidden">
        <img 
          src={imageUrl} 
          alt={movie.title} 
          className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
        />
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{movie.title}</h3>
        <p className="text-gray-400 mb-4 font-medium">{releaseYear}</p>
        
        <Link 
          to={`/movies/${movie.id}`} 
          className="inline-block w-full text-center py-2 bg-red-600/80 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;