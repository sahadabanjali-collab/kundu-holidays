import React from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { BookingModal } from './components/common/BookingModal';
import { WhatsAppButton } from './components/common/WhatsAppButton';
import { HomePage } from './components/home/HomePage';
import { AboutPage } from './components/about/AboutPage';
import { GalleryGrid } from './components/gallery/GalleryGrid';
import { ContactPage } from './components/contact/ContactPage';
import { DestinationsOverviewPage } from './components/destinations/DestinationsOverviewPage';
import { DestinationDetail } from './components/destinations/DestinationDetail';
import { DESTINATIONS } from './data/destinations';

const AppContent: React.FC = () => {
  const { currentPath, navigate } = useRouter();

  // Match destination pages
  const destinationMatch = DESTINATIONS.find(
    (d) => `/destinations/${d.slug}` === currentPath
  );

  const renderPage = () => {
    if (destinationMatch) {
      return <DestinationDetail destination={destinationMatch} />;
    }

    switch (currentPath) {
      case '/about':
        return <AboutPage />;
      case '/gallery':
        return <GalleryGrid />;
      case '/destinations':
        return <DestinationsOverviewPage />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-amber-500 selection:text-white">
      {/* Sticky Header */}
      <Header />

      {/* Main Page Route View */}
      <main className="flex-grow">
        {renderPage()}
      </main>

      {/* Global Booking / Enquiry Modal */}
      <BookingModal />

      {/* WhatsApp Floating Contact Widget */}
      <WhatsAppButton />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}
