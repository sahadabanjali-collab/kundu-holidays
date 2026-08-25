import React from 'react';
import { HeroSlider } from './HeroSlider';
import { WelcomeSection } from './WelcomeSection';
import { PopularDestinations } from './PopularDestinations';
import { WhyChooseUs } from './WhyChooseUs';
import { CtaBanner } from './CtaBanner';

export const HomePage: React.FC = () => {
  return (
    <div id="home-page" className="min-h-screen">
      <HeroSlider />
      <WelcomeSection />
      <PopularDestinations />
      <WhyChooseUs />
      <CtaBanner />
    </div>
  );
};
