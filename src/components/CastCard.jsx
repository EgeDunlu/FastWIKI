const CastCard = ({ actor }) => {
  // TMDB'den gelen profil fotoğrafını birleştir (Fotoğraf yoksa placeholder koy)
  const profileUrl = actor.profile_path 
    ? `https://image.tmdb.org/t/p/w500${actor.profile_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:scale-105 transition-all duration-300 backdrop-blur-sm group flex flex-col">
      <div className="relative aspect-[2/3] overflow-hidden">
        <img 
          src={profileUrl} 
          alt={actor.name} 
          className="w-full h-full object-cover group-hover:opacity-80 transition-opacity grayscale group-hover:grayscale-0"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow justify-center text-center">
        <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">{actor.name}</h3>
        <p className="text-red-500 font-medium text-sm line-clamp-2">{actor.character}</p>
      </div>
    </div>
  );
};

export default CastCard;