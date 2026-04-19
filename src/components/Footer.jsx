const Footer = () => {
  return (
    <footer className="mt-20 border-t border-white/10 bg-black/40 backdrop-blur-md py-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo ve Slogan */}
          <div className="text-center md:text-left">
            <h2 className="text-xl font-black italic tracking-widest text-red-600">
              FAST<span className="text-white">WIKI</span>
            </h2>
            <p className="text-gray-500 text-sm mt-1 uppercase tracking-tighter">
              "A quarter mile at a time..."
            </p>
          </div>

          {/* Orta Kısım - Aile Temalı Yazı */}
          <div className="text-center">
            <p className="text-gray-400 text-sm font-medium">
              This project was developed for the <span className="text-red-500">SE 3355</span> Midterm assignment.
            </p>
            <p className="text-gray-600 text-[10px] mt-2 uppercase tracking-[0.3em]">
              © 2026 Ege Dunlu - Ride or Die
            </p>
          </div>

          {/* İletişim & Sosyal Medya */}
          <div className="flex flex-col items-center md:items-end gap-3">
            <a href="mailto:egedunlu11@gmail.com" className="text-gray-400 hover:text-red-500 transition-colors text-sm font-medium flex items-center gap-2 group">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500 group-hover:text-red-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              egedunlu11@gmail.com
            </a>
            <div className="flex gap-4">
              <span className="text-gray-500 hover:text-white cursor-pointer transition-colors text-sm">Github</span>
              <span className="text-gray-500 hover:text-white cursor-pointer transition-colors text-sm">LinkedIn</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;