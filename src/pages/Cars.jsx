import { Link } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';

const Cars = () => {

  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {

    if (audioRef.current) {
      audioRef.current.volume = 0.4; 
      const playPromise = audioRef.current.play();

      if (playPromise !== undefined) {
        playPromise.catch(error => {

          console.log("Otomatik çalma için kullanıcı etkileşimi bekleniyor.");
        });
      }
    }


    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);


  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMuted(audioRef.current.muted);
    }
  };

  const iconicCars = [
    {
      id: 1,
      model: "1970 Dodge Charger R/T",
      driver: "Dominic Toretto",
      film: "The Fast and the Furious (2001)",
      description: "The 900-horsepower monster Dom built with his father.",
      image: "https://static0.hotcarsimages.com/wordpress/wp-content/uploads/2024/10/1970-charger-rt.jpg?w=1200&h=628&fit=crop" 
    },
    {
      id: 2,
      model: "1999 Nissan Skyline GT-R R34",
      driver: "Brian O'Conner",
      film: "2 Fast 2 Furious (2003)",
      description: "The legend of street racing with its silver and blue striped design.",
      image: "https://i.pinimg.com/736x/67/f0/5d/67f05d633a4a5c813cb1cccf6cc89abe.jpg" 
    },
    {
      id: 3,
      model: "1994 Toyota Supra MK IV",
      driver: "Brian O'Conner",
      film: "The Fast and the Furious (2001)",
      description: "The orange legend brought from the scrapyard and turned into a Ferrari killer.",
      image: "https://www.topgear.com/sites/default/files/2021/06/Block%20Shot%20-%20Lot%20%23744%20-%201994%20TOYOTA%20SUPRA%20-.jpg?w=892&h=502" 
    },
    {
      id: 4,
      model: "1997 Mazda RX-7 Veilside",
      driver: "Han Seoul-Oh",
      film: "The Fast and the Furious: Tokyo Drift (2006)",
      description: "A work of art with a special body kit created for drifting on the streets of Tokyo.",
      image: "https://cdn.motor1.com/images/mgl/1Z176w/s3/1992-mazda-rx-7-fd-veilside-fortune-coupe-from-tokyo-drift.webp" 
    },
    {
      id: 5,
      model: "Nissan Silvia S15 Spec-R",
      driver: "Sean Boswell",
      film: "The Fast and the Furious: Tokyo Drift (2006)",
      description: "The MONA LISA of the car world, tearing up the streets of Tokyo.",
      image: "https://goharderofficial.com/wp-content/uploads/2024/10/s15-mona1-1-of-1-scaled-600x400.jpg" 
    },
    {
      id: 6,
      model: "Honda S2000 ",
      driver: "Suki",
      film: "2 Fast 2 Furious (2003)",
      description: "Designed to fly over Miami bridges with its pink color and nitrous system.",
      image: "https://i.redd.it/y81zzz0ur7j21.jpg" 
    }
  ];

  return (
    <div className="pt-28 pb-10">

      <audio ref={audioRef} loop autoPlay>
        <source src="/cars_theme.mp3" type="audio/mpeg" />
      </audio>


      <button 
        onClick={toggleMute}
        className="fixed bottom-10 right-10 z-50 text-white/40 hover:text-red-600 transition-colors duration-300 flex items-center gap-3 font-bold tracking-widest text-[10px] uppercase group"
      >
        <div className="w-12 h-[1px] bg-white/10 group-hover:bg-red-600/50 transition-all"></div>
        {isMuted ? "UNMUTE" : "MUTE"}
      </button>

      <div className="flex justify-between items-end mb-10 border-b border-white/20 pb-4">
        <div>
          <h1 className="text-4xl font-black text-white mb-2 tracking-wider uppercase italic">
            G<span className="text-red-600">A</span>R<span className="text-red-600">A</span>GE
          </h1>
          <p className="text-gray-400 text-lg font-light tracking-wide">Legendary machines that left their mark on the asphalt.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {iconicCars.map((car) => (
          <div key={car.id} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 backdrop-blur-sm group flex flex-col border-b-4 border-b-transparent hover:border-b-red-600">
            <div className="relative h-64 overflow-hidden">
              <img 
                src={car.image} 
                alt={car.model} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
              />
              <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md border border-white/10 text-red-600 font-black px-3 py-1 rounded-lg text-xs tracking-tighter uppercase">
                Owner: {car.driver}
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-red-600 transition-colors tracking-tight">{car.model}</h3>
              <p className="text-red-500/80 font-bold text-[10px] uppercase tracking-[0.2em] mb-4">First Appearance: {car.film}</p>
              <p className="text-gray-400 italic text-sm leading-relaxed border-l-2 border-red-600/30 pl-3">"{car.description}"</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cars;