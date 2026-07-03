import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';

// Layout
import SiteLayout from '@/components/layout/SiteLayout';

// Core Pages
import Home from '@/pages/Home';
import Immobilien from '@/pages/Immobilien';
import ImmobilienDetail from '@/pages/ImmobilienDetail';
import Referenzen from '@/pages/Referenzen';
import Kundenstimmen from '@/pages/Kundenstimmen';
import Team from '@/pages/Team';
import Kontakt from '@/pages/Kontakt';
import Immobilienbewertung from '@/pages/Immobilienbewertung';
import Karriere from '@/pages/Karriere';
import Blog from '@/pages/Blog';
import Videos from '@/pages/Videos';
import Verkaufen from '@/pages/Verkaufen';
import Bewertung from '@/pages/Bewertung';
import Bewertungen from '@/pages/Bewertungen';
import Feedback from '@/pages/Feedback';
import Impressum from '@/pages/Impressum';
import Datenschutz from '@/pages/Datenschutz';

// SEO Hub Pages
import Dienstleistungen from '@/pages/Dienstleistungen';
import Standorte from '@/pages/Standorte';
import FAQ from '@/pages/FAQ';

// Service Pages
import HausVerkaufen from '@/pages/dienstleistungen/HausVerkaufen';
import WohnungVerkaufen from '@/pages/dienstleistungen/WohnungVerkaufen';
import Immobilienkauf from '@/pages/dienstleistungen/Immobilienkauf';
import Liegenschaftsverwaltung from '@/pages/dienstleistungen/Liegenschaftsverwaltung';
import ErbschaftImmobilien from '@/pages/dienstleistungen/ErbschaftImmobilien';

// Region Pages
import ImmobilienmaklerAargau from '@/pages/regionen/ImmobilienmaklerAargau';
import ImmobilienmaklerFreiamt from '@/pages/regionen/ImmobilienmaklerFreiamt';
import ImmobilienOberwilLieli from '@/pages/regionen/ImmobilienOberwilLieli';
import ImmobilienmaklerMuri from '@/pages/regionen/ImmobilienmaklerMuri';
import ImmobilienmaklerBremgarten from '@/pages/regionen/ImmobilienmaklerBremgarten';
import ImmobilienmaklerWohlen from '@/pages/regionen/ImmobilienmaklerWohlen';
import ImmobilienmaklerLenzburg from '@/pages/regionen/ImmobilienmaklerLenzburg';
import ImmobilienmaklerAarau from '@/pages/regionen/ImmobilienmaklerAarau';
import ImmobilienmaklerBaden from '@/pages/regionen/ImmobilienmaklerBaden';
import ImmobilienmaklerZug from '@/pages/regionen/ImmobilienmaklerZug';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-[#4854A4] rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <Routes>
      <Route element={<SiteLayout />}>
        {/* Core */}
        <Route path="/" element={<Home />} />
        <Route path="/immobilien" element={<Immobilien />} />
        <Route path="/immobilien/:id" element={<ImmobilienDetail />} />
        <Route path="/referenzen" element={<Referenzen />} />
        <Route path="/kundenstimmen" element={<Kundenstimmen />} />
        <Route path="/team" element={<Team />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="/immobilienbewertung" element={<Immobilienbewertung />} />
        <Route path="/karriere" element={<Karriere />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/verkaufen" element={<Verkaufen />} />
        <Route path="/bewertung" element={<Bewertung />} />
        <Route path="/bewertungen" element={<Bewertungen />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/datenschutz" element={<Datenschutz />} />

        {/* SEO Hubs */}
        <Route path="/dienstleistungen" element={<Dienstleistungen />} />
        <Route path="/standorte" element={<Standorte />} />
        <Route path="/faq" element={<FAQ />} />

        {/* Service Pages */}
        <Route path="/haus-verkaufen" element={<HausVerkaufen />} />
        <Route path="/wohnung-verkaufen" element={<WohnungVerkaufen />} />
        <Route path="/immobilienkauf" element={<Immobilienkauf />} />
        <Route path="/liegenschaftsverwaltung" element={<Liegenschaftsverwaltung />} />
        <Route path="/erbschaft-immobilien" element={<ErbschaftImmobilien />} />

        {/* Region Pages */}
        <Route path="/immobilienmakler-aargau" element={<ImmobilienmaklerAargau />} />
        <Route path="/immobilienmakler-freiamt" element={<ImmobilienmaklerFreiamt />} />
        <Route path="/immobilien-oberwil-lieli" element={<ImmobilienOberwilLieli />} />
        <Route path="/immobilienmakler-muri" element={<ImmobilienmaklerMuri />} />
        <Route path="/immobilienmakler-bremgarten" element={<ImmobilienmaklerBremgarten />} />
        <Route path="/immobilienmakler-wohlen" element={<ImmobilienmaklerWohlen />} />
        <Route path="/immobilienmakler-lenzburg" element={<ImmobilienmaklerLenzburg />} />
        <Route path="/immobilienmakler-aarau" element={<ImmobilienmaklerAarau />} />
        <Route path="/immobilienmakler-baden" element={<ImmobilienmaklerBaden />} />
        <Route path="/immobilienmakler-zug" element={<ImmobilienmaklerZug />} />

        <Route path="*" element={<PageNotFound />} />
      </Route>
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App