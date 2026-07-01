import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import { EditProvider } from '@/context/EditContext';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Admin from '@/pages/Admin';

function App() {
  return (
    <EditProvider>
      <Router>
        <div className="min-h-screen bg-adf-black text-white">
          <Navigation />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </EditProvider>
  );
}

export default App;
