import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import StepCardsStack from './components/StepCardsStack';
import DetailedFeaturesSection from './components/DetailedFeaturesSection';
import PricingSection from './components/PricingSection';
import Footer from './components/Footer';
import LoadingOverlay from './components/LoadingOverlay';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ValidateIdeas from './pages/ValidateIdeas';
import SavedReports from './pages/SavedReports';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <LoadingOverlay />
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <div className="flex flex-col min-h-screen bg-[#222831]">
                <Header />
                <main className="flex-1">
                  <Hero />
                  <StepCardsStack />
                  <DetailedFeaturesSection />
                  <PricingSection />
                </main>
                <Footer />
              </div>
            </>
          }
        />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Navigate to="/dashboard/validate" replace />} />
          <Route path="validate" element={<ValidateIdeas />} />
          <Route path="saved-reports" element={<SavedReports />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;