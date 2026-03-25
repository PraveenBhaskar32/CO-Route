import { AuthProvider } from './context/AuthContext';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import HowItWorksSection from './components/HowItWorksSection';
import ParkingSearchComponent from './components/ParkingSearchComponent';
import Footer from './components/Footer';

function App() {
  return (
    <AuthProvider>
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <ParkingSearchComponent />
      <Footer />
    </AuthProvider>
  );
}

export default App;
