// ─── App.jsx ──────────────────────────────────────────────────────────────────
import { BrowserRouter } from 'react-router-dom';
import { Navbar, Footer } from './components/Navbar/Navbar';
import AppRoutes from './routes/AppRoutes';

// Global styles (imported in correct cascade order)
import './assets/styles/variables.css';
import './assets/styles/animations.css';
import './assets/styles/global.css';

export default function App() {
  return (
    <BrowserRouter>
      {/* header.container-wrapper */}
      <header className="header-container-wrapper">
        <Navbar />
      </header>

      {/* body-container-wrapper */}
      <section className="body-container-wrapper">
        <div className="container">
          <AppRoutes />
        </div>
      </section>

      {/* footer */}
      <Footer />
    </BrowserRouter>
  );
}
