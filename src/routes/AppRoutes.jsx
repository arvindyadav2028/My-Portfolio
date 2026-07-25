// ─── routes/AppRoutes.jsx ─────────────────────────────────────────────────────
import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '../utils/constants';

import Home    from '../pages/Home';
import About   from '../pages/About';
import { ExperiencePage, PortfolioPage, ContactPage, CertificationsPage } from '../pages/Resume';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/"                       element={<Navigate to={ROUTES.HOME} replace />} />
      <Route path={ROUTES.HOME}             element={<Home />} />
      <Route path={ROUTES.ABOUT}            element={<About />} />
      <Route path={ROUTES.EXPERIENCE}       element={<ExperiencePage />} />
      <Route path={ROUTES.PORTFOLIO}        element={<PortfolioPage />} />
      <Route path={ROUTES.CERTIFICATIONS}   element={<CertificationsPage />} />
      <Route path={ROUTES.CONTACT}          element={<ContactPage />} />
    </Routes>
  );
}