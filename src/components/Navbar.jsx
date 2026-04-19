import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
  // Aktif link stili için yardımcı fonksiyon
  const navLinkClass = ({ isActive }) => 
    `transition-all duration-300 hover:text-red-500 uppercase text-xs tracking-[0.2em] font-bold ${
      isActive ? 'text-red-600' : 'text-gray-300'
    }`;

  return (
    <nav className="fixed w-full z-[100] bg-black/60 backdrop-blur-xl border-b border-white/5 shadow-2xl">
      <div className="w-full px-8 md:px-20 py-5 flex justify-between items-center">
        
        {/* --- MODERN LOGO TASARIMI --- */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex flex-col items-end">
            <span className="text-3xl md:text-4xl font-black italic tracking-tighter text-white leading-none group-hover:text-red-600 transition-colors">
              FAST<span className="text-red-600 group-hover:text-white">WIKI</span>
            </span>
            <div className="h-[3px] w-full bg-red-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-right mt-1"></div>
          </div>
          
          {/* Hız Göstergesi Efekti */}
          <div className="hidden sm:flex gap-1 items-end h-4">
            <div className="w-1 h-2 bg-white/20"></div>
            <div className="w-1 h-3 bg-white/40"></div>
            <div className="w-1 h-4 bg-red-600 animate-pulse"></div>
          </div>
        </Link>
        
        {/* --- NAVİGASYON LİNKLERİ --- */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/movies" className={navLinkClass}>
            Movies
          </NavLink>
          <NavLink to="/cast" className={navLinkClass}>
            Cast
          </NavLink>
          <NavLink to="/locations" className={navLinkClass}>
            Locations
          </NavLink>
          
          {/* Vurgulu Araba Linki */}
          <NavLink 
            to="/cars" 
            className={({ isActive }) => 
              `px-4 py-2 border-2 transition-all duration-500 uppercase text-xs font-black tracking-widest italic ${
                isActive 
                ? 'bg-red-600 border-red-600 text-white' 
                : 'border-red-600/50 text-red-500 hover:bg-red-600 hover:text-white'
              }`
            }
          >
            Garage
          </NavLink>
        </div>

        {/* Mobil Görünüm için Küçük Bir Detay (Opsiyonel) */}
        <div className="md:hidden text-red-600 font-black italic">
          MENU
        </div>

      </div>
    </nav>
  );
};

export default Navbar;