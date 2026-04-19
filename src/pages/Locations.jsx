import { useState, useEffect } from 'react';
import api from '../services/api';

const Locations = () => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        // İkonik mekanlara sahip 4 filmin ID'leri:
        // Tokyo Drift (9615), Fast Five (51497), Furious 7 (168259), Hızlı ve Öfkeli 9 (385128)
        const movieIds = [9615, 51497, 168259, 385128];
        
        // Filmlerin detaylarını aynı anda çekiyoruz
        const responses = await Promise.all(
          movieIds.map(id => api.get(`/movie/${id}`))
        );

        let allLocations = [];
        
        // Filmlerin 'production_countries' (Çekim yapılan ülkeler) verisini alıyoruz
        responses.forEach(res => {
          if (res.data.production_countries) {
            res.data.production_countries.forEach(country => {
              allLocations.push({
                id: country.iso_3166_1, // Benzersiz ID (Örn: "JP", "BR")
                name: country.name,
                featuredIn: res.data.title, // Hangi filmde geçtiği
                // O filmin arka plan resmini mekan resmi olarak kullanıyoruz
                image: res.data.backdrop_path 
                  ? `https://image.tmdb.org/t/p/w780${res.data.backdrop_path}` 
                  : 'https://via.placeholder.com/780x439?text=Location+Image'
              });
            });
          }
        });

        // ABD gibi ülkeler birden fazla filmde geçiyorsa, tekrarı önlemek için listeyi benzersiz (unique) yapıyoruz
        const uniqueLocations = Array.from(new Map(allLocations.map(loc => [loc.id, loc])).values());

        setLocations(uniqueLocations);
        setLoading(false);
      } catch (err) {
        console.error("Mekan API Hatası:", err);
        setError("Failed to load location data.");
        setLoading(false);
      }
    };

    fetchLocations();
  }, []);

  if (loading) return <div className="pt-32 text-center text-2xl text-white animate-pulse">Booking Flights...</div>;
  if (error) return <div className="pt-32 text-center text-xl text-red-500">{error}</div>;

  return (
    <div className="pt-28 pb-10">
      <h1 className="text-4xl font-black text-white mb-2 tracking-wider uppercase">GLOBAL OPERATIONS</h1>
      <p className="text-gray-400 mb-10 text-lg">From the streets of Los Angeles to Tokyo, the locations where the family left their mark.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {locations.map((loc) => (
          <div key={loc.id} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:-translate-y-2 transition-all duration-300 backdrop-blur-sm group">
            <div className="relative aspect-video overflow-hidden">
              <img 
                src={loc.image} 
                alt={loc.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              {/* Ülke Kodu Rozeti */}
              <div className="absolute top-4 right-4 bg-red-600/90 backdrop-blur-md text-white font-bold px-3 py-1 rounded-lg">
                {loc.id}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-2">{loc.name}</h3>
              <p className="text-gray-400">
                <span className="text-red-500 font-medium">Featured In:</span> {loc.featuredIn}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Locations;