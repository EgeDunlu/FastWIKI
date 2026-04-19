import { useState, useEffect } from 'react';
import api from '../services/api';
import CastCard from '../components/CastCard';

const Cast = () => {
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // NEW: State to control how many actors are shown (Criterion 3.b)
  const [displayLimit, setDisplayLimit] = useState(8);

  useEffect(() => {
    const fetchCast = async () => {
      try {
        // Fetching credits from 3 key movies to build a rich "Family" list
        const [movie1, movie3, movie5] = await Promise.all([
          api.get('/movie/9799/credits'),  // Fast & Furious 1
          api.get('/movie/9615/credits'),  // Tokyo Drift
          api.get('/movie/51497/credits')  // Fast Five
        ]);
        
        const combinedCast = [
          ...movie1.data.cast, 
          ...movie3.data.cast, 
          ...movie5.data.cast
        ];

        // Remove duplicates by Actor ID
        const uniqueCast = Array.from(
          new Map(combinedCast.map(actor => [actor.id, actor])).values()
        );

        // Sort by popularity and take the top 40 members to have enough data for "Load More"
        const familyCast = uniqueCast
          .sort((a, b) => b.popularity - a.popularity)
          .slice(0, 40); 
        
        setCast(familyCast);
        setLoading(false);
      } catch (err) {
        console.error("API Error:", err);
        setError("Failed to assemble the crew. Please check your connection.");
        setLoading(false);
      }
    };

    fetchCast();
  }, []);

  // Increase the display limit when button is clicked
  const handleLoadMore = () => {
    setDisplayLimit(prevLimit => prevLimit + 8);
  };

  if (loading) return <div className="pt-32 text-center text-2xl text-white animate-pulse font-black italic">ASSEMBLING THE CREW...</div>;
  if (error) return <div className="pt-32 text-center text-xl text-red-600 font-bold">{error}</div>;

  return (
    <div className="pt-28 pb-20">
      <div className="border-b border-white/10 mb-10 pb-4">
        <h1 className="text-4xl font-black text-white mb-2 tracking-wider uppercase italic">
          THE <span className="text-red-600">FAMILY</span>
        </h1>
        <p className="text-gray-400 text-lg italic italic">"I don't have friends, I've got family." - Dom Toretto</p>
      </div>
      
      {/* Responsive Grid Layout (Criterion 4.d) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {cast.slice(0, displayLimit).map((actor) => (
          <CastCard key={actor.id} actor={actor} />
        ))}
      </div>

      {/* LOAD MORE BUTTON (Criterion 3.b Requirement) */}
      {displayLimit < cast.length && (
        <div className="mt-20 text-center">
          <button 
            onClick={handleLoadMore}
            className="group relative inline-flex items-center justify-center px-10 py-4 font-black text-white transition-all duration-300 bg-red-600 hover:bg-white hover:text-red-600 uppercase tracking-tighter italic shadow-[0_0_20px_rgba(220,38,38,0.3)]"
          >
            <span className="relative">Show More Family Members</span>
            <div className="absolute -inset-1 border border-red-600 group-hover:scale-105 transition-transform"></div>
          </button>
        </div>
      )}
    </div>
  );
};

export default Cast;