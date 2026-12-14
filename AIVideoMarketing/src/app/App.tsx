import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SiteLayout } from '../components/layout/SiteLayout';
import { AboutPage, AgentsPage, HomePage, PortfolioPage, ServicesPage, VideosPage } from '../features/pages/MarketingPages';
import { ServiceDetailPage } from '../features/services/ServiceDetailPage';
import { StudioPage } from '../features/studio/StudioPage';
import { ContactPage } from '../features/contact/ContactPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="demo-videos" element={<VideosPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:slug" element={<ServiceDetailPage />} />
          <Route path="agents" element={<AgentsPage />} />
          <Route path="studio" element={<StudioPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
