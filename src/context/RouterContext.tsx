import React, { createContext, useContext, useState, useEffect } from 'react';
import { PageRoute } from '../types';

interface RouterContextType {
  currentPath: string;
  navigate: (to: string) => void;
  bookingModalOpen: boolean;
  openBookingModal: (destinationName?: string) => void;
  closeBookingModal: () => void;
  prefilledDestination: string;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

const TITLE_MAP: Record<string, string> = {
  '/': 'Kundu Holidays & Events | Tour & Travel Company',
  '/about': 'About Us | Kundu Holidays & Events',
  '/gallery': 'Travel Gallery | Kundu Holidays & Events',
  '/destinations': 'Travel Destinations | Kundu Holidays & Events',
  '/contact': 'Contact Us | Kundu Holidays & Events',
  '/destinations/sundarban': 'Sundarban Tour | Kundu Holidays & Events',
  '/destinations/chardham': 'Chardham Tour | Kundu Holidays & Events',
  '/destinations/kerala': 'Kerala Tour | Kundu Holidays & Events',
  '/destinations/rajasthan': 'Rajasthan Tour | Kundu Holidays & Events',
  '/destinations/himachal-pradesh': 'Himachal Pradesh Tour | Kundu Holidays & Events',
  '/destinations/nepal': 'Nepal Tour | Kundu Holidays & Events',
};

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const getInitialPath = (): string => {
    if (typeof window !== 'undefined') {
      const pathname = window.location.pathname;
      const hash = window.location.hash.replace('#', '');
      if (hash && hash.startsWith('/')) {
        return hash;
      }
      return pathname || '/';
    }
    return '/';
  };

  const [currentPath, setCurrentPath] = useState<string>(getInitialPath());
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [prefilledDestination, setPrefilledDestination] = useState<string>('');

  const navigate = (to: string) => {
    if (to === currentPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setCurrentPath(to);
    if (typeof window !== 'undefined') {
      try {
        window.history.pushState({}, '', to);
      } catch (e) {
        // Fallback for iframe sandboxes if pushState is restricted
        window.location.hash = to;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openBookingModal = (destinationName?: string) => {
    setPrefilledDestination(destinationName || '');
    setBookingModalOpen(true);
  };

  const closeBookingModal = () => {
    setBookingModalOpen(false);
  };

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const hash = window.location.hash.replace('#', '');
      const active = (hash && hash.startsWith('/')) ? hash : (path || '/');
      setCurrentPath(active);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const title = TITLE_MAP[currentPath] || 'Kundu Holidays & Events | Tour & Travel Company';
    document.title = title;
  }, [currentPath]);

  return (
    <RouterContext.Provider
      value={{
        currentPath,
        navigate,
        bookingModalOpen,
        openBookingModal,
        closeBookingModal,
        prefilledDestination,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = (): RouterContextType => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
};
