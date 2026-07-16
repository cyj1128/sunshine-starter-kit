import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import BriefcaseExperiencePage from './components/afterimage-archive/BriefcaseExperiencePage';
import BriefcaseLandingPage from './components/afterimage-archive/BriefcaseLandingPage';
import CollectionDetailPage from './components/afterimage-archive/CollectionDetailPage';
import EchoesExperiencePage from './components/afterimage-archive/EchoesExperiencePage';
import EnvelopeExperiencePage from './components/afterimage-archive/EnvelopeExperiencePage';
import SignalLostExperiencePage from './components/afterimage-archive/SignalLostExperiencePage';
import UnknownCoastExperiencePage from './components/afterimage-archive/UnknownCoastExperiencePage';
import AfterimagePressPage from './components/templates/AfterimagePressPage';
import { afterimageTheme as theme } from './styles/themes';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route index element={<BriefcaseLandingPage />} />
          <Route path="/briefcase" element={<BriefcaseExperiencePage />} />
          <Route path="/collections/last-summer" element={<AfterimagePressPage />} />
          <Route path="/collections/signal-lost" element={<SignalLostExperiencePage />} />
          <Route path="/collections/departure" element={<EnvelopeExperiencePage />} />
          <Route path="/collections/unknown-coast" element={<UnknownCoastExperiencePage />} />
          <Route path="/collections/echoes" element={<EchoesExperiencePage />} />
          <Route path="/press" element={<AfterimagePressPage />} />
          <Route path="/collections" element={<Navigate to="/" replace />} />
          <Route path="/collections/:slug" element={<CollectionDetailPage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
