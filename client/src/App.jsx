import { HashRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { Crops } from './pages/Crops';
import { CropDetails } from './pages/CropDetails';
import { Recommendation } from './pages/Recommendation';
import { DiseaseFinder } from './pages/DiseaseFinder';
import { DiseaseDetails } from './pages/DiseaseDetails';
import { SoilGuide } from './pages/SoilGuide';
import { Fertilizers } from './pages/Fertilizers';
import { Irrigation } from './pages/Irrigation';
import { MarketPrices } from './pages/MarketPrices';
import { Calendar } from './pages/Calendar';
import { Calculators } from './pages/Calculators';
import { Schemes } from './pages/Schemes';
import { Knowledge } from './pages/Knowledge';
import { ArticleDetails } from './pages/ArticleDetails';
import { Science } from './pages/Science';
import { About } from './pages/About';
import { NotFound } from './pages/NotFound';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/crops" element={<Crops />} />
          <Route path="/crops/:id" element={<CropDetails />} />
          <Route path="/recommendation" element={<Recommendation />} />
          <Route path="/diseases" element={<DiseaseFinder />} />
          <Route path="/diseases/:id" element={<DiseaseDetails />} />
          <Route path="/soil" element={<SoilGuide />} />
          <Route path="/fertilizers" element={<Fertilizers />} />
          <Route path="/irrigation" element={<Irrigation />} />
          <Route path="/market-prices" element={<MarketPrices />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/calculators" element={<Calculators />} />
          <Route path="/schemes" element={<Schemes />} />
          <Route path="/knowledge" element={<Knowledge />} />
          <Route path="/knowledge/:id" element={<ArticleDetails />} />
          <Route path="/science" element={<Science />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
