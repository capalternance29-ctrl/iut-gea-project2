import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import Home from './pages/Home';
import Formation from './pages/Formation';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center space-x-8">
                <Link to="/" className="flex items-center space-x-3">
                  <img src="/4bcs-mdnq_logo_logo-iut-bm-couleur.png" alt="IUT Brest-Morlaix" className="h-12 md:h-16" />
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900">CapAlternance</h1>
                </Link>
                <nav className="hidden lg:flex items-center space-x-6">
                  <Link to="/" className="text-gray-600 hover:text-primary font-medium transition-colors">
                    Accueil
                  </Link>
                  <Link to="/formation" className="text-gray-600 hover:text-primary font-medium transition-colors">
                    Formation GEA
                  </Link>
                </nav>
              </div>

              <div className="flex items-center space-x-4 md:space-x-6">
                <img src="/logo_UBO (2).png" alt="UBO" className="h-10 md:h-12" />
              </div>
            </div>
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/formation" element={<Formation />} />
          </Routes>
        </main>

        <footer className="bg-secondary text-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 text-gray-400">
              <a href="mailto:capalternance29@gmail.com" className="hover:text-primary transition-colors">
                capalternance29@gmail.com
              </a>
              <span className="hidden md:inline">•</span>
              <p>© 2026 CapAlternance - IUT de Brest</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
