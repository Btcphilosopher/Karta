import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureStrip from './components/FeatureStrip';
import BentoFeatures from './components/BentoFeatures';
import CardCustomizer from './components/CardCustomizer';
import Security from './components/Security';
import DownloadFooter from './components/DownloadFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-indigo-600/10 selection:text-indigo-600 antialiased font-sans">
      {/* Dynamic Header / Navigation */}
      <Navbar />

      {/* Hero layout & phone simulator dashboards */}
      <Hero />

      {/* Main Feature Horizontal Strip Row */}
      <FeatureStrip />

      {/* Interactive Bento Feature Blocks with live calculators & tools */}
      <BentoFeatures />

      {/* Interactive Card Customizer with live 3D tilting card simulation */}
      <CardCustomizer />

      {/* Interactive Security radar block & push alert test suite */}
      <Security />

      {/* Legal regulations, multi-column links and download buttons footer */}
      <DownloadFooter />
    </div>
  );
}
