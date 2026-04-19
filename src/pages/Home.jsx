import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Particle = ({ x, y }) => {
  const [style, setStyle] = useState({
    left: x, top: y,
    transform: 'translate(-50%, -50%) scale(0.2) rotate(0deg)',
    opacity: 1
  });

  useEffect(() => {
    // Dağılma alanını biraz daralttık ki daha zarif dursun
    const dx = (Math.random() - 0.5) * 100;
    const dy = (Math.random() - 0.5) * 100;
    // Boyutları küçülttük (0.2 ile 1.0 arası)
    const size = Math.random() * 0.8 + 0.2;
    // Modern bir etki için dönüş (rotation) animasyonu da ekledik
    const rot = (Math.random() - 0.5) * 180;

    const raf = requestAnimationFrame(() => {
      setStyle({
        left: x, top: y,
        transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${size}) rotate(${rot}deg)`,
        opacity: 0,
        transition: 'all 1s cubic-bezier(0.1, 0.8, 0.3, 1)'
      });
    });

    return () => cancelAnimationFrame(raf);
  }, [x, y]);

  return (
    <div
      className="absolute pointer-events-none mix-blend-screen"
      style={{ ...style }}
    >
      {/* Modern, 4 köşeli kavisli yıldız (sparkle) ikonu */}
      <svg
        width="14" height="14"
        viewBox="0 0 24 24"
        fill="white"
        style={{ filter: 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.9))' }}
      >
        <path d="M12 2C12 2 12 10 20 12C12 14 12 22 12 22C12 22 12 14 4 12C12 10 12 2 12 2Z" />
      </svg>
    </div>
  );
};

const Home = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Dramatik kararma efekti için yeni state
  const [isFadingOut, setIsFadingOut] = useState(false);

  const videoRef = useRef(null);

  // Kullanıcının ekleyeceği gerilim müziği için referans
  const tensionMusicRef = useRef(null);

  const [particles, setParticles] = useState([]);
  const lastParticleTime = useRef(0);
  const particleIdRef = useRef(0);

  const handleMouseMove = (e) => {
    if (hasStarted || isFadingOut) return; // Geçiş sırasında partikül çıkmasın
    const now = Date.now();
    if (now - lastParticleTime.current > 20) {
      lastParticleTime.current = now;

      const id1 = particleIdRef.current++;
      const id2 = particleIdRef.current++;
      const id3 = particleIdRef.current++;

      const newParticles = [
        { id: id1, x: e.clientX, y: e.clientY },
        { id: id2, x: e.clientX + (Math.random() - 0.5) * 15, y: e.clientY + (Math.random() - 0.5) * 15 },
        { id: id3, x: e.clientX + (Math.random() - 0.5) * 15, y: e.clientY + (Math.random() - 0.5) * 15 }
      ];

      setParticles(prev => [...prev, ...newParticles]);

      setTimeout(() => {
        setParticles(prev => prev.filter(p => p.id !== id1 && p.id !== id2 && p.id !== id3));
      }, 800);
    }
  };

  // Deneyimi başlatan fonksiyon (Gaza Bas)
  const startExperience = () => {
    // 1. Ekranı karartmaya başla ve müziği başlat
    setIsFadingOut(true);

    if (tensionMusicRef.current) {
      tensionMusicRef.current.volume = 0.5;
      tensionMusicRef.current.play().catch(e => console.log("Ses oynatma hatası:", e));
    }

    // 2. Ekran tam siyah olduktan sonra bekle ve 4.5. saniyede (ses efektinin finaline doğru) videoyu başlat
    setTimeout(() => {
      setHasStarted(true);

      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.play();
      }

      // 3. Perdeyi açarak (fade-in) videoyu göster. (Transition süresi 1500ms olduğu için 6. saniyede tam aydınlanmış olacak)
      setIsFadingOut(false);

    }, 4500); // 4.5 saniye siyah ekranda bekleme süresi
  };

  // Sağ alttaki buton için ses kontrol fonksiyonu
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
    // Gerilim müziğinin de sesini kısmak istersen:
    if (tensionMusicRef.current) {
      tensionMusicRef.current.muted = !tensionMusicRef.current.muted;
    }
  };

  return (
    <div className="absolute top-0 left-0 w-full h-screen overflow-hidden flex items-center bg-black">

      {/* KULLANICININ EKLENECEĞİ GERİLİM MÜZİĞİ */}
      {/* Talimat: public klasörünün içine 'tension_music.mp3' (veya başka isimde) dosyanı at ve src kısmını ona göre güncelle. */}
      <audio ref={tensionMusicRef}>
        <source src="/tension_music.mp3" type="audio/mpeg" />
      </audio>

      {/* 1. KATMAN: DRAMATİK KARARMA PERDESİ */}
      {/* Bu div, isFadingOut true olduğunda ekranı zifiri karanlık yapar, false olduğunda görünmez olur. */}
      <div
        className={`absolute inset-0 z-[200] bg-black pointer-events-none transition-opacity duration-[1500ms] ${isFadingOut ? 'opacity-100' : 'opacity-0'
          }`}
      ></div>

      {/* 2. KATMAN: GİRİŞ EKRANI (SPLASH SCREEN) */}
      {!hasStarted && (
        <div
          className="absolute inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
          onMouseMove={handleMouseMove}
        >
          {particles.map(p => (
            <Particle key={p.id} x={p.x} y={p.y} />
          ))}

          <div className="text-center mb-20 relative z-10 flex flex-col items-center">
            <h2 className="text-4xl md:text-6xl font-black tracking-[0.4em] md:tracking-[0.6em] uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-gray-500 via-white to-gray-500 animate-[pulse_3s_ease-in-out_infinite] drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
              Are you ready?
            </h2>
          </div>

          <button
            onClick={startExperience}
            className="relative z-10 group px-14 py-6 flex items-center justify-center transition-all duration-700 hover:scale-105"
          >
            {/* Çerçeve Efekti */}
            <div className="absolute inset-0 border border-white/10 group-hover:border-red-600/80 transition-colors duration-500"></div>

            {/* Arka plan Glow Efekti */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-red-600/10 backdrop-blur-md transition-all duration-500 group-hover:shadow-[0_0_50px_rgba(220,38,38,0.5)]"></div>

            {/* Metin */}
            <span className="relative text-gray-500 group-hover:text-white font-black text-xl md:text-2xl uppercase italic tracking-[0.4em] transition-all duration-500">
              HIT THE GAS
            </span>
          </button>
          <p className="text-gray-600 mt-6 text-xs tracking-widest uppercase relative z-10"></p>
        </div>
      )}

      {/* 3. KATMAN: VİDEO KATMANI */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          loop
          playsInline
          className="w-full h-full object-cover opacity-40"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60"></div>
      </div>

      {/* 4. KATMAN: ANA İÇERİK */}
      <div className="relative z-20 w-full px-8 md:px-20 lg:px-32">
        <div className="max-w-5xl">
          {/* YENİ MODERN, DEVASA BAŞLIK */}
          <h1 className="text-[4.5rem] sm:text-[7rem] md:text-[9rem] lg:text-[11rem] leading-[0.85] font-black mb-8 tracking-tighter uppercase italic flex flex-col group cursor-default">
            <span
              className="text-transparent transition-all duration-700 group-hover:text-white"
              style={{ WebkitTextStroke: '4px rgba(255,255,255,0.9)' }}
            >
              FAST
            </span>
            <span className="text-white ml-2 sm:ml-12 transition-all duration-700 group-hover:scale-105 origin-left">
              <span className="text-red-600 drop-shadow-[0_0_60px_rgba(220,38,38,0.8)] pr-2 md:pr-4">&</span>FURIOUS
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 mb-12 font-light tracking-widest border-l-4 border-red-600 pl-6 italic max-w-2xl">
            "If I win, I take the cash, and the respect. To some people, that's more important. -Brian O'Conner"
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <Link
              to="/movies"
              className="bg-red-600 hover:bg-red-700 text-white font-black py-4 px-12 rounded-sm transition-all duration-300 transform hover:skew-x-[-12deg] text-center tracking-tighter uppercase shadow-lg shadow-red-600/20"
            >
              DISCOVER MOVIES
            </Link>

            <Link
              to="/cars"
              className="bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/20 text-white font-black py-4 px-12 rounded-sm transition-all duration-300 transform hover:skew-x-[-12deg] text-center tracking-tighter uppercase"
            >
              ENTER GARAGE
            </Link>
          </div>
        </div>
      </div>

      {/* 🔊 SAĞ ALTTAKİ SES KONTROL BUTONU (Giriş yaptıktan sonra görünür) */}
      {hasStarted && (
        <button
          onClick={toggleMute}
          className="absolute bottom-10 right-10 z-50 text-white/40 hover:text-red-600 transition-colors duration-300 flex items-center gap-3 font-bold tracking-widest text-[10px] uppercase group"
        >
          <div className="w-12 h-[1px] bg-white/10 group-hover:bg-red-600/50 transition-all"></div>
          {isMuted ? "UNMUTE" : "MUTE"}
        </button>
      )}

    </div>
  );
};

export default Home;