import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Movies from './pages/Movies';
import MovieDetail from './pages/MovieDetail';
import Cast from './pages/Cast';
import Locations from './pages/Locations';
import Cars from './pages/Cars';
import Home from './pages/Home';
import Footer from './components/Footer';

const AppContent = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-neutral-900 bg-gradient-to-br from-neutral-900 to-black font-sans flex flex-col">
      <Navbar />
      
      {/* Koşullu Main: Ana sayfada kısıtlama yok, diğerlerinde container var  */}
      <main className={`flex-grow relative ${location.pathname !== '/' ? 'container mx-auto px-4' : 'w-full'}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetail />} />
          <Route path="/cast" element={<Cast />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/cars" element={<Cars />} />
        </Routes>
      </main>

      {/* Ana sayfa hariç her yerde Footer göster [cite: 47, 57] */}
      {location.pathname !== '/' && <Footer />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;