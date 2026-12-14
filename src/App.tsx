
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Legends from './pages/Legends';
import Practice from './pages/Practice';
import RacingNews from './pages/RacingNews';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/legends" element={<Legends />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/news" element={<RacingNews />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
