import { useState, useEffect } from 'react';
import api from '../services/api';
import MovieCard from '../components/MovieCard';

const Movies = () => {
  // Verileri tutacağımız state'ler (Ödevin istediği useState kullanımı)
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Sayfa yüklendiğinde API'den veri çekecek effect (useEffect kullanımı)
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await api.get('/collection/9485');
        
        // Gelen filmleri çıkış tarihine (release_date) göre kronolojik sıralıyoruz
        const sortedMovies = response.data.parts.sort((a, b) => {
          // Tarihleri Date objesine çevirip birbirinden çıkararak küçükten büyüğe sıralıyoruz
          return new Date(a.release_date) - new Date(b.release_date);
        });

        setMovies(sortedMovies);
        setLoading(false);
      } catch (err) {
        console.error("API Hatası:", err);
        setError("Error loading movies. Check your API key.");
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // Yüklenme durumu
  if (loading) return <div className="pt-32 text-center text-2xl text-white animate-pulse">Opening Garage Doors (Loading)...</div>;
  
  // Hata durumu
  if (error) return <div className="pt-32 text-center text-xl text-red-500">{error}</div>;

  // Arama çubuğuna yazılan metne göre filmleri anlık olarak filtreleriz
  const filteredMovies = movies.filter((movie) => 
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
return (
    <div className="pt-28 pb-10">
      <h1 className="text-4xl font-black text-white mb-2 tracking-wider uppercase">MOVIE COLLECTION</h1>
      <p className="text-gray-400 mb-8 text-lg">All movies of the legendary saga together.</p>
      
      {/* --- YENİ EKLENEN ARAMA ÇUBUĞU --- */}
      <div className="mb-10 max-w-md">
        <input 
          type="text" 
          placeholder="Search movies (e.g. Tokyo, Furious...)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 px-5 py-3 rounded-xl outline-none focus:border-red-500 focus:bg-white/20 transition-all backdrop-blur-sm"
        />
      </div>
      
      {/* Eğer arama sonucu boşsa kullanıcıya bilgi ver */}
      {filteredMovies.length === 0 && (
        <div className="text-xl text-gray-400 py-10">No movies found matching "{searchTerm}".</div>
      )}

      {/* Grid Yapısı - ARTIK filteredMovies KULLANIYORUZ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Movies;